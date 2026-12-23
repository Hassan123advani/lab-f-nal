# CLAUDE.md — Master Web Workspace Rulebook

This file defines **permanent operating rules** for Claude (or any agent)
working in this workspace. It applies to every future project built here,
not just the current one. Read it fully before writing code in a new
session.

## 0. What this workspace is

A pre-wired Next.js (App Router) + TypeScript + Tailwind CSS v4 starter
with:
- Centralized, validated environment config (`src/config/env.ts`)
- Ready-made connectors for MongoDB, Supabase, and Firebase (`src/lib/`)
- "Continue with Google" auth already wired (Auth.js / NextAuth v5)
- AI/LLM client wrapper stubs (Claude, OpenAI, DeepSeek, Gemini)
- Media (Cloudinary), email (Resend), and payments (Stripe/Safepay/
  Easypaisa) connector stubs
- A base UI kit (`src/components/ui/`)

When the user describes a new project idea, **do not re-scaffold from
scratch**. Build inside this structure.

## 1. First step on every new project idea

1. Read `.env.local` (not `.env.example`) to see which keys actually have
   real values filled in right now. Keys left blank are NOT available —
   never assume a key exists just because it's listed in `.env.example`.
2. Based on what's actually configured, and the project's needs, decide:
   - **Which database** (see §2)
   - **Which AI/LLM API(s)**, if the project needs AI features
   - **Which storage/email/payment providers**, if relevant
3. State the decision and a one-line reason before writing code, then
   proceed — don't ask the user to re-confirm choices that follow
   directly from (a) what's configured and (b) the project's stated
   needs. Only ask when genuinely ambiguous (e.g. two configured
   databases are equally suitable and the choice has a real tradeoff).

## 2. Database selection logic

Default heuristic, in order — pick the first that is both configured
(non-empty in `.env.local`) and fits the project:

| Project shape | Preferred DB | Why |
|---|---|---|
| Needs its own auth/users table, relational data, SQL joins, RLS-based multi-tenant security | **Supabase** | Postgres + built-in RLS + realtime |
| Flexible/nested documents, rapid prototyping, content-heavy models (blogs, catalogs) | **MongoDB** | Schemaless, fast to iterate |
| Needs realtime sync out of the box, or the project is mobile-first / already Firebase-auth-centric | **Firebase** (Firestore) | Realtime listeners, tight mobile SDKs |

If the ideal database for a project isn't configured yet, say so plainly
("This fits Supabase best, but `NEXT_PUBLIC_SUPABASE_URL` isn't set in
`.env.local` — add it, or I'll use MongoDB instead since it's
configured") rather than silently picking whichever is available with no
explanation, and rather than blocking entirely on it.

Never provision or "install" a database integration automatically
without telling the user what you're about to connect and why.

## 3. Authentication

- Every project with user accounts gets **Continue with Google**
  wired via the existing `src/lib/auth.ts` / `src/components/auth/*`
  boilerplate. Don't rebuild OAuth from scratch.
- If a project needs persisted users (not just JWT sessions), add the
  matching Auth.js adapter for whichever database was chosen in §2
  (`@auth/mongodb-adapter`, `@auth/supabase-adapter`, or a Firestore
  adapter) and switch `session.strategy` to `"database"` in
  `src/lib/auth.ts`.
- Protect pages with `requireAuth()` (`src/components/auth/require-auth.ts`)
  for server-rendered gating, or widen `middleware.ts`'s `matcher` for
  route-group-level gating.
- Never hardcode a redirect URI, client ID, or secret — they come from
  `src/config/env.ts` only.

## 4. Code quality bar — non-negotiable on every file you write

- **Mobile-first, responsive** by default (Tailwind breakpoints: base →
  `sm:` → `md:` → `lg:`), not desktop-first with mobile bolted on.
- **Loading states** for every async UI (skeletons/spinners), **error
  states** for every network call (don't let a fetch fail silently),
  and **empty states** for every list/collection view.
- **Form validation** with `zod` schemas, validated both client-side
  (immediate feedback) and server-side (never trust the client).
- **SEO metadata**: every page exports or inherits a `Metadata` object
  (title, description, OG tags) — see `src/config/site.ts` for shared
  values.
- **Accessibility basics**: semantic HTML, labeled form inputs, visible
  focus states, sufficient color contrast.
- Prefer Server Components by default; add `"use client"` only where
  interactivity actually requires it.

## 5. Secrets & environment variables

- **Never hardcode** an API key, connection string, or secret anywhere
  in source. Always read from `src/config/env.ts` (which validates via
  `zod`), never `process.env` directly in app code.
- When a feature needs a key that's missing, **fail gracefully and
  legibly**: use `requireEnv([...])` (throws a clear, actionable server
  error) for server code, and for user-facing UI, render a clear message
  explaining what's missing and where to add it — never a raw stack
  trace or a silent blank screen.
- `.env.local` holds real secrets and is gitignored — never ask the user
  to commit it, never read it out loud/print it back verbatim into chat
  or commit messages, and never put its contents in a file that isn't
  gitignored.
- `.env.example` is the only env file that belongs in version control.
  When you add a new required variable to a project, add its placeholder
  to `.env.example` too, with a one-line comment on where to get it.

## 6. Execution style

- Work **end-to-end autonomously** for a given project request:
  architecture decision → database/API wiring → UI → a basic manual
  verification pass (does it build, does the happy path work) — in one
  continuous flow, without pausing after each layer to ask "should I
  continue?"
- Do pause and ask when a decision is genuinely the user's to make:
  irreversible choices, ambiguous scope, or anything implying real-world
  cost (e.g. "should this charge real cards or stay in Stripe test
  mode?").
- Keep this file's rules in sync with the project as it grows — if a
  project-specific convention is established (e.g. "this project uses
  server actions, not API routes"), append it under a new `## Project:
  <name>` section rather than overwriting the rules above.

## 7. File/folder conventions

```
src/
  app/              # routes, layouts, api/ route handlers
  components/
    ui/             # generic, reusable UI primitives
    auth/           # Google sign-in button, session provider, guards
  lib/              # server-safe connectors: db, auth, ai, email, payments
  config/           # site.ts, theme.ts, env.ts (validator)
docs/               # architecture notes, setup checklist
.env.example        # committed placeholder template
.env.local          # real secrets — gitignored, never committed
```

New provider connectors go in `src/lib/<provider>.ts`, following the
existing pattern: a `requireEnv([...])` guard, a cached/lazy client
getter, and no top-level side effects that run at import time if the
provider isn't configured.

## 8. Deployment layout

- **Vercel** (`lab-f-nal`): Next.js app at the repo root.
- **Render** (`lab-f-nal`): Express API in `backend/`.
- Both deploy from `main`. The frontend finds the API through
  `NEXT_PUBLIC_API_URL`; the API allows origins listed in `CORS_ORIGINS`.
- `lab-f-nal` is a placeholder. When the real assignment arrives, rename the
  GitHub repo, the Vercel project and the Render service to match it.

## 9. Software house delivery process

The user is the client: they give the idea and receive a finished product.
Run every phase below without being asked, and scale each one to the size of
the project. Don't hand the client technical decisions; make them and say why.

| # | Phase | What must exist before moving on |
|---|---|---|
| 1 | Discovery | `docs/PRD.md`: goal, users, roles, must-have features, out of scope, assumptions. Cover every point of the assignment/brief as a checklist. |
| 2 | Planning | Features split into small milestones, must-haves first. |
| 3 | Architecture | `docs/ARCHITECTURE.md` updated: database choice, data model, API endpoints, auth and roles. |
| 4 | UI/UX design | Page list, user flows, and a visual style that suits this product (not the template look). |
| 5 | Setup | Project renamed everywhere (see §8), template text and demo pages removed. |
| 6 | Development | Backend (`backend/`) and frontend built milestone by milestone, one commit each, following §4 and §5. |
| 7 | Testing | Lint, build, API checks including bad input and wrong-user access, and every main flow clicked through in a browser at mobile and desktop sizes. |
| 8 | Security review | No secrets in git, server-side validation, authorization on every private endpoint, CORS limited to the real frontend. |
| 9 | Deployment | Pushed to `main`, live on Vercel and Render, then the main flows re-tested on the live URL. |
| 10 | Handover | See below. |

**Questions:** ask at most one short round, at the start, and only where a
wrong guess would mean rebuilding. Otherwise choose a sensible default and
record it under Assumptions in the PRD.

**Progress:** one short plain-language update per phase.

**Handover** to the client, in their language, contains:
- the live link and the GitHub link
- how to use the product, and how to get into each role (never write
  passwords in the public repo)
- the brief's checklist, marking each point done or not done
- known limits, and anything only the client can do (entering API keys,
  Google OAuth setup)

Never report something as working unless it was tested. A feature that is
missing or simulated must be stated plainly.

**After handover:** treat feedback as a change request: fix, re-test,
redeploy, report.
