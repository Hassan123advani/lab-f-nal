import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import type { Session } from "next-auth";

/**
 * Server-side route guard. Call from the top of a Server Component page
 * that must be logged in to view:
 *
 *   export default async function DashboardPage() {
 *     const session = await requireAuth();
 *     return <p>Welcome {session.user.name}</p>;
 *   }
 *
 * Redirects to /login (preserving the original destination) when there
 * is no session.
 */
export type AuthedSession = Session & { user: NonNullable<Session["user"]> };

export async function requireAuth(redirectTo = "/dashboard"): Promise<AuthedSession> {
  const session = await auth();
  if (!session?.user) {
    redirect(`/login?callbackUrl=${encodeURIComponent(redirectTo)}`);
  }
  return session as AuthedSession;
}
