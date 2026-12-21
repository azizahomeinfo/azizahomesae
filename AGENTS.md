# Architecture rules

- Workspace (/workspace) rules live in src/workspace/AGENTS.md: DB functions and guards own every state change; roles enforced in RLS/storage, never UI only.
- Frontend buying-run labels are defined by `PRIORITY_BANDS` and resolved only through `bandLabel`, so unknown database band numbers cannot render undefined labels.
- Coordinator/GM project countdown reads auto-task instructions and deadlines in Dubai time; contractor-date saves refresh project and task queries, leaving all scheduling to database triggers and money out of the panel.
- Marketing pages (except Index and NotFound) are per-route chunks via `lazyPage(file, import)` in `App.tsx`'s `pageRoutes`; a new page goes there with its src/pages file name. The browser awaits `preloadPage` before hydrating (a suspended page is not the pre-rendered markup), the prerender gets pages from `providePages`' eager glob, and each page's chunk is modulepreloaded from the Vite manifest. Keep `entry-server.tsx`'s React tree the same shape as `main.tsx`'s: an extra sibling shifts every `useId` and React 18 does not report it.
