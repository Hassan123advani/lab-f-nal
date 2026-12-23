/**
 * Centralized environment validation.
 *
 * Import `env` anywhere you need a validated variable instead of reading
 * `process.env` directly. Every key is OPTIONAL at the schema level because
 * this workspace is a template meant to support many possible projects —
 * not every project needs every database or API. Call `requireEnv(keys)`
 * at the top of a module that genuinely cannot run without certain keys;
 * it throws a clear, actionable error instead of a cryptic runtime crash.
 */
import { z } from "zod";

/**
 * `.env.local` templates (and many hosting dashboards) often ship a key
 * with an empty string rather than omitting it entirely. Plain
 * `z.string().optional()` only treats `undefined` as "unset" — an empty
 * string still fails `.min(1)`/`.url()`. This treats `""` as `undefined`
 * first, so an unfilled placeholder behaves as "not configured" instead
 * of a validation error.
 */
const optionalString = (schema: z.ZodString = z.string().min(1)) =>
  z.preprocess((val) => (val === "" ? undefined : val), schema.optional());

const envSchema = z.object({
  // --- App ---
  NEXT_PUBLIC_APP_URL: optionalString(z.string().url()),
  NEXT_PUBLIC_API_URL: optionalString(z.string().url()),
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),

  // --- Auth (NextAuth / Auth.js) ---
  AUTH_SECRET: optionalString(),
  GOOGLE_CLIENT_ID: optionalString(),
  GOOGLE_CLIENT_SECRET: optionalString(),

  // --- MongoDB ---
  MONGODB_URI: optionalString(),

  // --- Supabase ---
  NEXT_PUBLIC_SUPABASE_URL: optionalString(z.string().url()),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: optionalString(),
  SUPABASE_SERVICE_ROLE_KEY: optionalString(),

  // --- Firebase ---
  NEXT_PUBLIC_FIREBASE_API_KEY: optionalString(),
  NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: optionalString(),
  NEXT_PUBLIC_FIREBASE_PROJECT_ID: optionalString(),
  NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET: optionalString(),
  NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID: optionalString(),
  NEXT_PUBLIC_FIREBASE_APP_ID: optionalString(),
  FIREBASE_SERVICE_ACCOUNT_KEY: optionalString(),

  // --- AI / LLM APIs ---
  ANTHROPIC_API_KEY: optionalString(),
  OPENAI_API_KEY: optionalString(),
  DEEPSEEK_API_KEY: optionalString(),
  GEMINI_API_KEY: optionalString(),

  // --- Media & Storage ---
  CLOUDINARY_CLOUD_NAME: optionalString(),
  CLOUDINARY_API_KEY: optionalString(),
  CLOUDINARY_API_SECRET: optionalString(),
  UNSPLASH_ACCESS_KEY: optionalString(),

  // --- Email ---
  RESEND_API_KEY: optionalString(),
  EMAIL_FROM: optionalString(),

  // --- Payments ---
  STRIPE_PUBLISHABLE_KEY: optionalString(),
  STRIPE_SECRET_KEY: optionalString(),
  STRIPE_WEBHOOK_SECRET: optionalString(),
  SAFEPAY_API_KEY: optionalString(),
  SAFEPAY_SECRET_KEY: optionalString(),
  EASYPAISA_STORE_ID: optionalString(),
  EASYPAISA_HASH_KEY: optionalString(),
});

export type Env = z.infer<typeof envSchema>;

// Next.js inlines NEXT_PUBLIC_* into browser code only when each one is
// referenced by its full name, so they must be listed here explicitly.
const publicEnv = {
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  NEXT_PUBLIC_FIREBASE_API_KEY: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  NEXT_PUBLIC_FIREBASE_PROJECT_ID: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  NEXT_PUBLIC_FIREBASE_APP_ID: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
};

function loadEnv(): Env {
  const parsed = envSchema.safeParse({ ...process.env, ...publicEnv });
  if (!parsed.success) {
    console.error(
      "[env] Invalid environment variables:\n",
      parsed.error.flatten().fieldErrors,
    );
    throw new Error(
      "Invalid environment variables. Check the console output above and your .env.local file.",
    );
  }
  return parsed.data;
}

export const env = loadEnv();

/**
 * Call this at the top of a server module that cannot function without
 * certain keys (e.g. a Mongo connector, a Stripe client). Throws a clear
 * error naming exactly what is missing and how to fix it, instead of
 * letting the app fail later with a confusing stack trace.
 */
export function requireEnv<K extends keyof Env>(keys: K[]): void {
  const missing = keys.filter((k) => !env[k]);
  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variable(s): ${missing.join(", ")}.\n` +
        `Add them to .env.local (see .env.example) and restart the dev server.`,
    );
  }
}

/** True when at least a MongoDB URI is configured. */
export const hasMongo = () => Boolean(env.MONGODB_URI);
/** True when Supabase URL + anon key are configured. */
export const hasSupabase = () =>
  Boolean(env.NEXT_PUBLIC_SUPABASE_URL && env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
/** True when the public Firebase web config is present. */
export const hasFirebase = () =>
  Boolean(env.NEXT_PUBLIC_FIREBASE_API_KEY && env.NEXT_PUBLIC_FIREBASE_PROJECT_ID);
/** True when Google OAuth credentials are configured. */
export const hasGoogleAuth = () =>
  Boolean(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET);
