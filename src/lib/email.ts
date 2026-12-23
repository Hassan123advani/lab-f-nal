/**
 * Transactional email via Resend, server-only.
 */
import { Resend } from "resend";
import { env, requireEnv } from "@/config/env";

export function getResendClient() {
  requireEnv(["RESEND_API_KEY"]);
  return new Resend(env.RESEND_API_KEY);
}

export async function sendEmail(params: {
  to: string | string[];
  subject: string;
  html: string;
}) {
  requireEnv(["RESEND_API_KEY", "EMAIL_FROM"]);
  const resend = getResendClient();
  return resend.emails.send({
    from: env.EMAIL_FROM as string,
    to: params.to,
    subject: params.subject,
    html: params.html,
  });
}
