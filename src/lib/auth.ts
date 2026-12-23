/**
 * Auth.js (NextAuth v5) configuration — "Continue with Google" boilerplate.
 *
 * This is deliberately provider-agnostic about persistence: by default it
 * runs in JWT session mode (no database adapter needed), which works
 * immediately with zero DB setup. If a project needs persisted users/
 * accounts, add an adapter here (e.g. `@auth/mongodb-adapter` or
 * `@auth/supabase-adapter`) matching whichever database CLAUDE.md picks
 * for that project, and switch `session.strategy` to "database".
 */
import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { env, hasGoogleAuth } from "@/config/env";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: hasGoogleAuth()
    ? [
        Google({
          clientId: env.GOOGLE_CLIENT_ID,
          clientSecret: env.GOOGLE_CLIENT_SECRET,
        }),
      ]
    : [],
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub;
      }
      return session;
    },
  },
  trustHost: true,
});
