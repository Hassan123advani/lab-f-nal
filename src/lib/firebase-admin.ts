/**
 * Firebase Admin SDK — server-only. Verifying ID tokens, privileged
 * Firestore access, etc. Never import this from a Client Component.
 *
 * FIREBASE_SERVICE_ACCOUNT_KEY should hold the full JSON of a service
 * account key, either as a raw JSON string or base64-encoded, set as a
 * single-line environment variable.
 */
import { getApps, initializeApp, cert, getApp, type App } from "firebase-admin/app";
import { env, requireEnv } from "@/config/env";

function parseServiceAccount() {
  const raw = env.FIREBASE_SERVICE_ACCOUNT_KEY as string;
  const json = raw.trim().startsWith("{") ? raw : Buffer.from(raw, "base64").toString("utf8");
  return JSON.parse(json);
}

export function getFirebaseAdminApp(): App {
  requireEnv(["FIREBASE_SERVICE_ACCOUNT_KEY"]);
  if (getApps().length) return getApp();
  return initializeApp({
    credential: cert(parseServiceAccount()),
  });
}
