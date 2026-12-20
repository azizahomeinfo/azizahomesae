# CLAUDE.md - azizahomes.com (Aziza Homes site + /workspace)

**azizahomes.com** is the Aziza Homes marketing site plus the internal staff system at `/workspace` (leads, briefs, design, proposals, contracts, projects, FF&E, procurement, snagging). Live business tool used daily by sales, designers, coordinator and GM: treat data and money logic as production-critical.

Offline Aziza tools (contract generator, invoice generator, PDF stamping, proposal page, turnaround board, schema archive) live in `~/Code/aziza-tools`, not in this repo.

The architecture rules and traps already live in the AGENTS.md files. Read them, do not duplicate them here:

@AGENTS.md
@src/workspace/AGENTS.md

## Tech Stack

| Layer | Choice | Notes |
|---|---|---|
| Frontend | Vite + React + TypeScript + shadcn/ui + Tailwind | Marketing pages are pre-rendered (`prerender.js`); `/workspace` is a client SPA |
| Backend | Supabase via Lovable Cloud | Postgres + RLS + triggers, auth, storage, edge functions in `supabase/functions/` |
| Hosting | Lovable project `42f81cc4-5ebb-4778-878b-d6a6d394a71e` | GitHub `main` is the live source; Lovable syncs from it |

## Edit & Deploy Path

1. Edit locally, commit, `git push` to `main` (only when asked).
2. Wait until Lovable's `get_project` shows `latest_commit_sha` equal to the pushed commit.
3. Publish with the Lovable MCP `deploy_project` (free). **A commit is not a deploy.**
4. Verify the deployed bundle, not the repo: load `/workspace` and grep the `WorkspaceApp-*.js` chunk for a string unique to the change, or open the page and read the console.

## Verification Commands

```bash
npx tsc --noEmit -p tsconfig.app.json   # passes clean as of 2026-12-20: must stay at 0 errors
npx eslint <changed files>              # lint only changed files: src/workspace has pre-existing lint errors
npm run build:client                    # when touching routing, entry, or build config
```

There are no automated tests. Prove behaviour by loading the page as the relevant role, or by calling PostgREST with that user's live token (see memory notes on `innerText` and `Prefer: return=representation` pitfalls).

## Safety Rules

- **Never call Lovable `send_message`** and never prompt Lovable's AI: it spends credits, and the same balance funds the live backend. Edit through git instead.
- **Database changes:** dry-run via `query_database` inside `begin; ... rollback;` first, then apply. Roles are enforced in RLS, triggers and storage policies, never in the UI alone.
- **Money and roles are sensitive:** proposals, quotations, contracts, payment terms and anything touching cost/margin visibility need `/hostile-review` before pushing.
- **Client-facing documents** (proposals, agreements) are shown to Veronica before anything reaches a client.

## What NOT to Do

- Do not build from `~/Archive/2026-cleanup/code-originals/azizahomesae-main`: it is a stale April ZIP, not this repo.
- Do not let Lovable's agent and a direct push write to the repo in the same stretch of work.
- Do not report a change as live until the deployed bundle has been checked.
- Do not store dates as UTC-day strings in workspace logic: dates shown to staff are Dubai time.
- `<add new traps here, one line each, with the reason>`
