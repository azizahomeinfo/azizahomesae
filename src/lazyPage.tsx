import type { ComponentType } from "react";

/**
 * Publishing replaces the hashed bundles and DELETES the old ones, so a tab opened before a deploy
 * gets a 404 the moment it finally imports the workspace: "Failed to fetch dynamically imported
 * module", and the screen simply never arrives (Veronica, 2026-11-05: "cannot reach the workflow,
 * fail to catch" — four deploys that day). UpdateNotice only asks the person to reload, and only
 * every few minutes, so it cannot catch a navigation in between. The cure is the one the browser
 * needs anyway: fetch the new index. Reload once, remembered for the tab so a genuinely broken
 * build (or being offline) shows the error instead of looping.
 */
const RELOADED = "ws.stale-chunk-reload";
export const clearStaleChunkFlag = () => {
  try { sessionStorage.removeItem(RELOADED); } catch { /* private window */ }
};

export const freshChunk = <T,>(load: () => Promise<T>): Promise<T> =>
  load().then((m) => {
    try { sessionStorage.removeItem(RELOADED); } catch { /* private window: nothing to clear */ }
    return m;
  }).catch((err) => {
    let retried = true;
    try {
      retried = sessionStorage.getItem(RELOADED) === "1";
      if (!retried) sessionStorage.setItem(RELOADED, "1");
    } catch { retried = true; } // can't remember: never reload, show the error
    // Offline: reloading would swap the page being read for the browser's "no internet" screen.
    if (retried || navigator.onLine === false) throw err;
    window.location.reload();
    return new Promise<T>(() => {}); // the reload takes over; never resolve
  });

export type LazyPage = ComponentType & { file: string; preload: () => Promise<boolean>; prefetch: () => void };

/**
 * The prerender renders synchronously and its build cannot `await` at the top level, so
 * entry-server.tsx imports every page eagerly and hands them over here before rendering.
 * Keyed by file name under src/pages (e.g. "BlogPost"). Empty in the browser.
 */
const serverPages: Record<string, ComponentType> = {};
export const providePages = (mods: Record<string, { default: ComponentType }>) => {
  for (const [p, m] of Object.entries(mods)) serverPages[p.replace(/^.*\/|\.tsx$/g, "")] = m.default;
};

/**
 * A marketing page in its own chunk that can be loaded BEFORE React renders it. React.lazy can't do
 * that: it only learns its module has arrived after it has suspended once, and a suspended page
 * during hydration is not the pre-rendered markup. So main.tsx awaits `preload()` for the matched
 * route first (the prerender gets its pages from `providePages`), and the page then renders
 * synchronously, identical to the pre-rendered HTML. Any other first render (client-side
 * navigation) suspends to the <Suspense> around the routes.
 */
export function lazyPage(file: string, load: () => Promise<{ default: ComponentType }>): LazyPage {
  let Loaded: ComponentType | null = null;
  let failed: unknown = null;
  let pending: Promise<boolean> | null = null;
  const preload = () =>
    (pending ??= freshChunk(load).then(
      (m) => { Loaded = m.default; return true; },
      (err) => { failed = err; return false; }, // settle; main.tsx then leaves the static page alone
    ));
  const Page = () => {
    Loaded ??= serverPages[file] ?? null;
    if (Loaded) return <Loaded />;
    if (failed) throw failed; // a real error, not another promise: suspending again would loop
    throw preload();
  };
  // Background fetch: never the stale-chunk reload above (it must not reload a page the visitor is
  // reading), and a failure is simply forgotten so the real navigation tries again.
  const prefetch = () => {
    if (!pending && !Loaded) load().then((m) => { Loaded ??= m.default; }, () => {});
  };
  return Object.assign(Page, { file, preload, prefetch });
}
