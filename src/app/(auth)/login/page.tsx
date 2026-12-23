import { GoogleSignInButton } from "@/components/auth/google-signin-button";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { hasGoogleAuth } from "@/config/env";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const { callbackUrl } = await searchParams;

  return (
    <div className="flex flex-1 items-center justify-center p-6">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Sign in</CardTitle>
          <CardDescription>Continue with your Google account to proceed.</CardDescription>
        </CardHeader>

        {hasGoogleAuth() ? (
          <GoogleSignInButton callbackUrl={callbackUrl ?? "/dashboard"} />
        ) : (
          <p className="rounded-md border border-amber-300 bg-amber-50 p-3 text-sm text-amber-800 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-200">
            Google sign-in isn&apos;t configured yet. Add{" "}
            <code className="font-mono">GOOGLE_CLIENT_ID</code> and{" "}
            <code className="font-mono">GOOGLE_CLIENT_SECRET</code> to{" "}
            <code className="font-mono">.env.local</code> (see{" "}
            <code className="font-mono">.env.example</code>).
          </p>
        )}
      </Card>
    </div>
  );
}
