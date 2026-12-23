# Setup Checklist

Run through this once per machine / once per new real project.

## 1. Install dependencies

```bash
npm install
```

## 2. Create your local env file

`.env.local` already exists as a placeholder (gitignored). Fill in real
values for whatever this project needs — you don't need every section,
only what the project uses.

- [ ] `AUTH_SECRET` — generate with `npx auth secret`
- [ ] `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` — from Google Cloud
      Console → APIs & Services → Credentials → OAuth client ID → Web
      application. Authorized redirect URI:
      `http://localhost:3000/api/auth/callback/google`
      (and the production equivalent once deployed)
- [ ] Pick **one** database and fill in its section (see CLAUDE.md §2):
  - MongoDB Atlas → `MONGODB_URI`
  - Supabase → `NEXT_PUBLIC_SUPABASE_URL`,
    `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
  - Firebase → the `NEXT_PUBLIC_FIREBASE_*` block +
    `FIREBASE_SERVICE_ACCOUNT_KEY`
- [ ] AI features? Add the matching key (`ANTHROPIC_API_KEY`,
      `OPENAI_API_KEY`, `DEEPSEEK_API_KEY`, or `GEMINI_API_KEY`) and
      `npm install` that provider's SDK (see `src/lib/ai.ts` comments).
- [ ] Image uploads? `CLOUDINARY_*` or `UNSPLASH_ACCESS_KEY`.
- [ ] Transactional email? `RESEND_API_KEY` + `EMAIL_FROM`.
- [ ] Payments? `STRIPE_*` (test mode keys to start), or
      `SAFEPAY_*` / `EASYPAISA_*`.

## 3. Run the dev server

```bash
npm run dev
```

Visit `http://localhost:3000`. If Google sign-in isn't configured yet,
`/login` shows a clear message instead of crashing.

## 4. Before shipping

- [ ] `npm run lint` passes
- [ ] `npm run build` succeeds
- [ ] Every env var the deployed app needs is also set in the hosting
      provider's dashboard (Vercel/Render/etc.) — `.env.local` never
      ships with the app.
- [ ] Google OAuth's authorized redirect URI includes the production
      domain.
- [ ] Stripe keys switched from test (`sk_test_`/`pk_test_`) to live
      only when the project is actually ready to take real payments.
