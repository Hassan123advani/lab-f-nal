"use client";

import { useSession, signOut } from "next-auth/react";
import Image from "next/image";
import { GoogleSignInButton } from "./google-signin-button";

/**
 * Drop into a header/navbar. Shows a sign-in button when logged out, and
 * the user's avatar + a sign-out action when logged in.
 */
export function UserMenu() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <div className="h-9 w-9 animate-pulse rounded-full bg-zinc-200 dark:bg-zinc-800" />;
  }

  if (!session?.user) {
    return <GoogleSignInButton className="w-auto px-3 py-2 text-xs" />;
  }

  return (
    <div className="flex items-center gap-3">
      {session.user.image ? (
        <Image
          src={session.user.image}
          alt={session.user.name ?? "User avatar"}
          width={32}
          height={32}
          className="rounded-full"
        />
      ) : (
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-200 text-xs font-medium dark:bg-zinc-800">
          {session.user.name?.[0] ?? "U"}
        </div>
      )}
      <span className="text-sm font-medium">{session.user.name}</span>
      <button
        type="button"
        onClick={() => signOut({ callbackUrl: "/" })}
        className="text-sm text-zinc-500 underline-offset-2 hover:underline"
      >
        Sign out
      </button>
    </div>
  );
}
