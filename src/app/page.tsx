import { SystemStatus } from "@/components/system-status";
import { UserMenu } from "@/components/auth/user-menu";
import { siteConfig } from "@/config/site";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="flex items-center justify-between border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
        <span className="font-semibold">{siteConfig.name}</span>
        <UserMenu />
      </header>

      <main className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
        <h1 className="text-3xl font-semibold tracking-tight">Master Web Workspace</h1>
        <p className="max-w-md text-zinc-600 dark:text-zinc-400">
          A production-ready Next.js + TypeScript + Tailwind scaffold with
          Google sign-in and multi-database connectors wired and ready.
          Read <code className="font-mono">CLAUDE.md</code> and{" "}
          <code className="font-mono">docs/SETUP_CHECKLIST.md</code> to get started.
        </p>
        <SystemStatus />
      </main>
    </div>
  );
}
