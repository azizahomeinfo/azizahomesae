import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import App, { preloadPage, prefetchPage, prefetchPages } from "./App.tsx";
import { clearStaleChunkFlag } from "./lazyPage";
import "./index.css";
import "./i18n/config";

const root = document.getElementById("root")!;
const app = (
  <HelmetProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </HelmetProvider>
);

/**
 * Hydrate only the page that was actually pre-rendered for this URL. dist/index.html is both the
 * homepage and the SPA fallback, so /workspace (and any route without its own file) arrives carrying
 * the marketing homepage's markup; hydrating that fails the mismatch check, React discards the whole
 * tree and re-renders — which looks like the page breaking on a hard refresh. prerender.js stamps
 * each file with the route it belongs to, so the comparison is exact.
 */
const tidy = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p);
const prerenderedFor = document.querySelector('meta[name="prerendered-path"]')?.getAttribute("content");
const isOwnPage = !!prerenderedFor && tidy(prerenderedFor) === tidy(window.location.pathname);

// Marketing pages are separate chunks (App.tsx): fetch this URL's page first, so hydration renders
// it synchronously and matches the pre-rendered markup instead of suspending. The visitor is already
// looking at that markup, so the wait costs nothing visible.
void preloadPage(window.location.pathname).then((ok) => {
  if (import.meta.env.PROD && isOwnPage && root.innerHTML.trim().length > 0) {
    // The page's chunk failed even after the one reload: keep the static page readable (its links
    // still work as ordinary page loads) rather than hydrate into an error.
    if (!ok) return;
    hydrateRoot(root, app);
  } else {
    root.innerHTML = ""; // drop another page's markup before mounting, so nothing flashes
    createRoot(root).render(app);
  }
  // Running means this tab's bundle is current: re-arm the stale-chunk reload for the next deploy.
  if (ok) clearStaleChunkFlag();
});

// Marketing visitors: fetch the other pages once this one has loaded and the browser is idle, and
// start a page the moment its link is pressed or hovered. Not in the staff app, which never needs them.
if (!window.location.pathname.startsWith("/workspace")) {
  const prefetchWhenIdle = () =>
    setTimeout(() => ("requestIdleCallback" in window ? requestIdleCallback(prefetchPages) : prefetchPages()), 3000);
  if (document.readyState === "complete") prefetchWhenIdle();
  else window.addEventListener("load", prefetchWhenIdle, { once: true });

  const onIntent = (e: Event) => {
    const a = (e.target as Element | null)?.closest?.("a[href^='/']");
    if (a) prefetchPage(new URL((a as HTMLAnchorElement).href).pathname);
  };
  document.addEventListener("pointerover", onIntent, { passive: true });
  document.addEventListener("touchstart", onIntent, { passive: true });
}
