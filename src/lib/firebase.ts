/**
 * Firebase client SDK (browser-safe) initializer.
 * For admin/server-side Firebase (Firestore with elevated privileges,
 * verifying ID tokens, etc.) see `@/lib/firebase-admin.ts`.
 */
import { getApps, initializeApp, getApp, type FirebaseOptions } from "firebase/app";
import { env, requireEnv } from "@/config/env";

export function getFirebaseConfig(): FirebaseOptions {
  requireEnv([
    "NEXT_PUBLIC_FIREBASE_API_KEY",
    "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN",
    "NEXT_PUBLIC_FIREBASE_PROJECT_ID",
  ]);
  return {
    apiKey: env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: env.NEXT_PUBLIC_FIREBASE_APP_ID,
  };
}

export function getFirebaseApp() {
  return getApps().length ? getApp() : initializeApp(getFirebaseConfig());
}
