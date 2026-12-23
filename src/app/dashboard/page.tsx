import { requireAuth } from "@/components/auth/require-auth";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { UserMenu } from "@/components/auth/user-menu";

export default async function DashboardPage() {
  const session = await requireAuth("/dashboard");

  return (
    <div className="mx-auto w-full max-w-3xl flex-1 p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <UserMenu />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Welcome, {session.user.name ?? session.user.email}</CardTitle>
          <CardDescription>
            This page is protected server-side by{" "}
            <code className="font-mono">requireAuth()</code> — only signed-in users
            reach it.
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}
