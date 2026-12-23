/**
 * Route-level request interception (Next.js "Proxy" — formerly
 * "Middleware"). Re-exports Auth.js's `auth` wrapper as the proxy
 * function, which refreshes/reads the session on matched requests.
 *
 * By default the matcher is empty (a safe no-op) — uncomment it and add
 * logic once a project needs certain paths gated before the page even
 * renders. Prefer the `requireAuth()` server helper
 * (`src/components/auth/require-auth.ts`) for per-page guards when
 * proxy-level protection isn't necessary — it gives better error pages /
 * redirects.
 */
export { auth as proxy } from "@/lib/auth";

export const config = {
  // matcher: ["/dashboard/:path*"],
  matcher: [],
};
