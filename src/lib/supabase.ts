/**
 * Supabase client connectors.
 *
 * - `supabaseBrowser` — safe to use in Client Components (anon key only).
 * - `supabaseServer()` — server-only client with the service role key,
 *   which bypasses Row Level Security. NEVER import this in a file that
 *   ships to the browser; it lives here specifically so it's easy to
 *   audit (grep for "supabaseServer" and confirm every call site is a
 *   Server Component, Route Handler, or Server Action).
 */
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { env, requireEnv } from "@/config/env";

let browserClient: SupabaseClient | null = null;

export function supabaseBrowser(): SupabaseClient {
  requireEnv(["NEXT_PUBLIC_SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_ANON_KEY"]);
  if (!browserClient) {
    browserClient = createClient(
      env.NEXT_PUBLIC_SUPABASE_URL as string,
      env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string,
    );
  }
  return browserClient;
}

export function supabaseServer(): SupabaseClient {
  requireEnv(["NEXT_PUBLIC_SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY"]);
  // Not cached module-level: created fresh per call so it never leaks
  // across requests in a long-lived server process.
  return createClient(
    env.NEXT_PUBLIC_SUPABASE_URL as string,
    env.SUPABASE_SERVICE_ROLE_KEY as string,
    { auth: { persistSession: false } },
  );
}
