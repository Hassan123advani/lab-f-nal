# Architecture Notes

## Stack

- **Next.js 16 (App Router)** — Server Components by default, Route
  Handlers for API endpoints, Turbopack dev/build.
- **TypeScript** — strict mode on.
- **Tailwind CSS v4** — CSS-first config: theme tokens live in
  `src/app/globals.css` under `@theme`, mirrored for type-safety in
  `src/config/theme.ts`. There is no `tailwind.config.js` — v4 doesn't
  use one by default.
- **Auth.js (NextAuth) v5** — JWT sessions out of the box, Google OAuth
  provider pre-wired. Swap in a database adapter when a project needs
  persisted accounts (see CLAUDE.md §3).

## Why no database is "the" database

This template stays database-agnostic on purpose: different project
ideas fit different databases. `src/lib/mongodb.ts`,
`src/lib/supabase.ts`, and `src/lib/firebase.ts` (+`firebase-admin.ts`)
are all present but inert until their env vars are set — none of them
run any code at import time that would fail if unconfigured. The
decision of *which one* to actually use for a given project is made at
build time per CLAUDE.md §2, not baked into the template.

## Request flow for a protected page

```
Browser → /dashboard
  → app/dashboard/page.tsx (Server Component)
    → requireAuth() → auth() [Auth.js] → reads JWT session cookie
      → no session? redirect to /login?callbackUrl=/dashboard
      → session? render page, session.user available server-side
```

## Client-side session access

`AuthSessionProvider` (mounted once in `app/layout.tsx`, fed the
server-read session) makes `useSession()` from `next-auth/react` work in
any Client Component without a loading flash on first paint.

## Adding a new external service

1. Add its env vars to `src/config/env.ts`'s zod schema (as `.optional()`
   unless truly global) and to `.env.example` with a comment on where to
   get them.
2. Create `src/lib/<service>.ts` following the existing pattern:
   `requireEnv([...])` guard, lazily-constructed client, no side effects
   on import.
3. Document the new variables' purpose in this file if they're
   non-obvious.

## Deployment

| Part | Host | Source |
|---|---|---|
| Next.js frontend | Vercel project `lab-f-nal` | repo root |
| Express API | Render service `lab-f-nal` (https://lab-f-nal.onrender.com) | `backend/` |

Pushing to `main` deploys both. The Render free plan sleeps when idle, so the
first request after a quiet period can take around a minute.

## Cache Components is off

`cacheComponents` is `false` in `next.config.ts` because the root layout reads
the session, which would otherwise need a `<Suspense>` boundary on every page.
