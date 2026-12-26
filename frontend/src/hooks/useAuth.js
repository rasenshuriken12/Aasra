import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

// Module-level cache: navigating (Home, browser Back, refresh of a route
// component) must never flash "signed out" while Supabase restores the
// persisted session from localStorage. Only an explicit SIGNED_OUT event
// (the Sign Out button) or a completed session check with no session
// may mark the user as signed out.
let cache = { user: null, loading: true };
const listeners = new Set();
let started = false;

function emit() { listeners.forEach((fn) => fn(cache)); }

function start() {
  if (started) return;
  started = true;
  supabase.auth.getSession()
    .then(({ data }) => {
      // Do not overwrite a user an auth event already delivered.
      if (data.session?.user) cache = { user: data.session.user, loading: false };
      else if (cache.loading) cache = { user: null, loading: false };
      emit();
    })
    .catch(() => { if (cache.loading) { cache = { user: null, loading: false }; emit(); } });
  supabase.auth.onAuthStateChange((event, session) => {
    if (session?.user) { cache = { user: session.user, loading: false }; emit(); return; }
    if (event === 'SIGNED_OUT') { cache = { user: null, loading: false }; emit(); return; }
    // INITIAL_SESSION / TOKEN_REFRESHED with null while restoring: ignore.
    // getSession() above is the authority for the initial check.
  });
}

export default function useAuth() {
  const [state, setState] = useState(cache);
  useEffect(() => {
    start();
    setState(cache);
    listeners.add(setState);
    return () => listeners.delete(setState);
  }, []);
  return state; // { user, loading }
}
