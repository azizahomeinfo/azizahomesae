import fs from 'node:fs';
import path from 'node:path';
import ReactDOMServer from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import App, { pageFileFor } from './App';
import { providePages } from './lazyPage';
import './i18n/config';

// Marketing pages are lazy chunks in the browser (App.tsx); renderToString cannot wait for one, so
// the prerender imports them all up front.
providePages(import.meta.glob<{ default: React.ComponentType }>('./pages/*.tsx', { eager: true }));

// A page's chunk would otherwise only be discovered after the main bundle has run — a whole extra
// round trip before the page can hydrate. A modulepreload for the chunk and its own imports starts
// them alongside the main bundle. Read from the client build's manifest (vite.config.ts `manifest`);
// prerender.js copies Helmet's <link> tags into each page's <head>, so they ride along with those.
// They are NOT rendered as a <Helmet> next to the router: an extra sibling shifts every useId on
// the server, so Radix aria-controls/aria-describedby ids stopped matching the client's (silently —
// React 18 does not check attributes when hydrating).
type Chunk = { file: string; isEntry?: boolean; imports?: string[] };
const manifest: Record<string, Chunk> = JSON.parse(
  fs.readFileSync(path.resolve(process.cwd(), 'dist/.vite/manifest.json'), 'utf-8'),
);
function pagePreloads(url: string): string[] {
  const file = pageFileFor(url);
  if (!file) return [];
  const key = `src/pages/${file}.tsx`;
  if (!manifest[key]) throw new Error(`entry-server: ${key} is not in the Vite manifest`); // fail loud
  const seen = new Set<string>();
  const walk = (k: string) => {
    const chunk = manifest[k];
    if (!chunk || chunk.isEntry || seen.has(chunk.file)) return;
    seen.add(chunk.file);
    for (const i of chunk.imports ?? []) walk(i);
  };
  walk(key);
  return [...seen].map((f) => `/${f}`);
}

export function render(url: string) {
  const helmetContext: { helmet?: HelmetServerState } = {};
  
  const html = ReactDOMServer.renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </HelmetProvider>
  );
  
  const helmet = helmetContext.helmet;
  const preloads = pagePreloads(url)
    .map((href) => `<link rel="modulepreload" crossorigin href="${href}">`)
    .join('');
  // Preload the homepage LCP photograph so browsers fetch it in parallel with CSS/JS
  const heroAsset = url === '/' ? manifest['src/assets/case-palace-emaar-beachfront-1.webp']?.file : undefined;
  const imagePreload = heroAsset
    ? `<link rel="preload" as="image" href="/${heroAsset}" fetchpriority="high">`
    : '';
  const existingLinks = helmet?.link?.toString() ?? '';
  const link = { toString: () => `${existingLinks}${imagePreload}${preloads}` };
  return { html, helmet: helmet ? { ...helmet, link } : { link } };
}
