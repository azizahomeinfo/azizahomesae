import { useState, useEffect } from "react";
import type { User, Session } from "@supabase/supabase-js";
import { loadSupabase } from "@/lib/supabase-lazy";

/**
 * Signed-in state for the marketing nav. The client is loaded after the page has rendered
 * (supabase-lazy.ts) — both server and first client render see "signed out", so hydration is
 * unaffected; a signed-in visitor sees the nav switch a moment later, as before.
 */
export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let unsubscribe = () => {};

    void loadSupabase().then((supabase) => {
      if (cancelled) return;
      // Set up auth state listener FIRST
      const { data: { subscription } } = supabase.auth.onAuthStateChange(
        (event, session) => {
          setSession(session);
          setUser(session?.user ?? null);
          setLoading(false);
        }
      );
      unsubscribe = () => subscription.unsubscribe();

      // THEN check for existing session
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (cancelled) return;
        setSession(session);
        setUser(session?.user ?? null);
        setLoading(false);
      });
    });

    return () => { cancelled = true; unsubscribe(); };
  }, []);

  const signOut = async () => {
    await (await loadSupabase()).auth.signOut();
  };

  return { user, session, loading, signOut };
};
