/**
 * The Supabase client is ~150 KB of the marketing bundle, and a visitor only needs it once they
 * submit a form (or for the nav's signed-in check, which can wait until after the page is up).
 * Importing it through here keeps it out of the main chunk, so it no longer delays the first
 * render on a phone. Same client instance as `@/lib/supabase-ssr`: the module is loaded once.
 */
export const loadSupabase = () => import("@/lib/supabase-ssr").then((m) => m.supabase);
