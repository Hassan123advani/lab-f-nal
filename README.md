# Master Web Workspace

A production-ready, provider-agnostic Next.js starter: App Router +
TypeScript + Tailwind CSS v4, with Google sign-in and MongoDB/Supabase/
Firebase connectors pre-wired (configure whichever one a given project
needs — none of them require the others).

## Quick start

```bash
npm install
cp .env.example .env.local   # already done — just fill in real values
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## What's in here

- `CLAUDE.md` — operating rules for an AI agent (or a human) building on
  top of this workspace. **Read this first.**
- `docs/ARCHITECTURE.md` — how the pieces fit together.
- `docs/SETUP_CHECKLIST.md` — step-by-step setup for a new project.
- `src/config/env.ts` — single source of truth for environment
  variables, validated with `zod`.
- `src/lib/` — connectors: `mongodb.ts`, `supabase.ts`, `firebase.ts` /
  `firebase-admin.ts`, `auth.ts`, `ai.ts`, `cloudinary.ts`, `email.ts`,
  `payments.ts`.
- `src/components/auth/` — "Continue with Google" button, session
  provider, user menu, `requireAuth()` server guard.
- `src/components/ui/` — base UI primitives (Button, Card, Input).

## Learn More

See `docs/ARCHITECTURE.md`, or the Next.js docs bundled at
`node_modules/next/dist/docs/` for this installed version.
