/**
 * Payment provider connectors. Stripe is wired as the primary SDK since
 * it has a first-class Node SDK; Safepay and Easypaisa (common in
 * Pakistan-market projects) are typically REST/HTTP integrations, so
 * they're left as fetch-based stubs — fill in the real endpoint per
 * their docs when a project needs them.
 */
import Stripe from "stripe";
import { env, requireEnv } from "@/config/env";

let stripeClient: Stripe | null = null;

export function getStripeClient(): Stripe {
  requireEnv(["STRIPE_SECRET_KEY"]);
  if (!stripeClient) {
    stripeClient = new Stripe(env.STRIPE_SECRET_KEY as string);
  }
  return stripeClient;
}

/** Placeholder Safepay REST call — replace URL/payload per Safepay's docs. */
export async function createSafepayCheckout(payload: Record<string, unknown>) {
  requireEnv(["SAFEPAY_API_KEY", "SAFEPAY_SECRET_KEY"]);
  const res = await fetch("https://sandbox.api.getsafepay.com/order/v1/init", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${env.SAFEPAY_API_KEY}`,
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Safepay error: ${res.status} ${await res.text()}`);
  return res.json();
}

/** Placeholder Easypaisa call — replace URL/payload per Easypaisa's docs. */
export async function createEasypaisaTransaction(_payload: Record<string, unknown>) {
  requireEnv(["EASYPAISA_STORE_ID", "EASYPAISA_HASH_KEY"]);
  throw new Error(
    "Easypaisa integration is a stub. Wire the real endpoint from Easypaisa's merchant docs for this project.",
  );
}
