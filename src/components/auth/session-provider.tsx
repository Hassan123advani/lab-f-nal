"use client";

import { SessionProvider } from "next-auth/react";
import type { Session } from "next-auth";

/**
 * Wrap the app (or a subtree) with this in a Client Component boundary so
 * `useSession()` works anywhere underneath. Usually mounted once in
 * `app/layout.tsx`, fed the server-read session so there's no flash of
 * "logged out" on first paint:
 *
 *   const session = await auth();
 *   <AuthSessionProvider session={session}>{children}</AuthSessionProvider>
 */
export function AuthSessionProvider({
  children,
  session,
}: {
  children: React.ReactNode;
  session: Session | null;
}) {
  return <SessionProvider session={session}>{children}</SessionProvider>;
}
