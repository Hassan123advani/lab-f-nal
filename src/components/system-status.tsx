"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { cn, sleep } from "@/lib/utils";

type State = "waking" | "connected" | "not_configured" | "error";
type Status = { backend: State; database: State };

const labels: Record<State, string> = {
  waking: "Starting…",
  connected: "Connected",
  not_configured: "Not configured",
  error: "Unavailable",
};

const dots: Record<State, string> = {
  waking: "animate-pulse bg-amber-500",
  connected: "bg-green-500",
  not_configured: "bg-zinc-400",
  error: "bg-red-500",
};

// Render's free plan sleeps when idle, so keep trying while it starts up.
const GIVE_UP_AFTER_MS = 90_000;

export function SystemStatus() {
  const [status, setStatus] = useState<Status>({ backend: "waking", database: "waking" });

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    async function check() {
      const deadline = Date.now() + GIVE_UP_AFTER_MS;
      while (!signal.aborted) {
        try {
          const next = await apiFetch<Status>("/api/status", { signal });
          if (!signal.aborted) setStatus(next);
          return;
        } catch {
          if (signal.aborted) return;
          if (Date.now() > deadline) {
            setStatus({ backend: "error", database: "error" });
            return;
          }
          await sleep(3000);
        }
      }
    }

    void check();
    return () => controller.abort();
  }, []);

  const rows: [string, State][] = [
    ["Frontend", "connected"],
    ["Backend", status.backend],
    ["Database", status.database],
  ];

  return (
    <ul aria-live="polite" className="mt-4 w-full max-w-xs divide-y divide-zinc-200 rounded-lg border border-zinc-200 text-sm dark:divide-zinc-800 dark:border-zinc-800">
      {rows.map(([name, state]) => (
        <li key={name} className="flex items-center justify-between px-4 py-3">
          <span className="font-medium">{name}</span>
          <span className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400">
            <span aria-hidden className={cn("h-2 w-2 rounded-full", dots[state])} />
            {labels[state]}
          </span>
        </li>
      ))}
    </ul>
  );
}
