// Copies filled-in keys from .env.local to Vercel (production), then puts the
// backend's keys on the clipboard for pasting into Render. Prints names only.
// Run: node scripts/push-env.mjs
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { parseEnv } from "node:util";

// These differ between local and production, or belong to one machine only.
const LOCAL_ONLY = new Set([
  "NODE_ENV", "NEXT_PUBLIC_APP_URL", "NEXT_PUBLIC_API_URL", "AUTH_SECRET", "VERCEL_OIDC_TOKEN",
]);
const BACKEND_KEYS = ["MONGODB_URI"];

const env = parseEnv(readFileSync(".env.local", "utf8"));
let failed = false;

for (const [key, value] of Object.entries(env)) {
  if (!value || LOCAL_ONLY.has(key)) continue;
  const { status } = spawnSync(`vercel env add ${key} production --force`, {
    input: value,
    shell: true,
    stdio: ["pipe", "ignore", "ignore"],
  });
  console.log(status === 0 ? "ok    " : "FAILED", key);
  if (status !== 0) failed = true;
}

const block = BACKEND_KEYS.filter((k) => env[k]).map((k) => `${k}=${env[k]}`).join("\n");
if (block && process.platform === "win32") {
  spawnSync("clip", { input: block });
  console.log("\nBackend keys are on the clipboard. In Render: Environment > Add from .env > paste > Save.");
}
process.exitCode = failed ? 1 : 0;
