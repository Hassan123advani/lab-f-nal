import { env } from "@/config/env";

/** Fetch JSON from the Express backend (backend/). Safe in browser and server code. */
export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  if (!env.NEXT_PUBLIC_API_URL) throw new Error("NEXT_PUBLIC_API_URL is not set");
  const res = await fetch(`${env.NEXT_PUBLIC_API_URL}${path}`, init);
  if (!res.ok) throw new Error(`API ${res.status}: ${path}`);
  return res.json() as Promise<T>;
}
