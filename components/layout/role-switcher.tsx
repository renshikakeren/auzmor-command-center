"use client";

import { useStore, useStoreApi, type ViewRole } from "@/lib/store";
import { cn } from "@/lib/utils";

const ROLES: ViewRole[] = ["manager", "member"];

/**
 * Demo-only view switcher (no real auth). Flips between the full manager
 * dashboard and a focused personal "member" view. The choice lives in the
 * store and is persisted to localStorage, so it survives reloads.
 */
export function RoleSwitcher() {
  const role = useStore((s) => s.viewRole);
  const api = useStoreApi();

  return (
    <div
      role="group"
      aria-label="View as"
      className="hidden md:flex items-center rounded-lg border border-white/[0.06] bg-white/[0.02] p-0.5 text-xs"
    >
      {ROLES.map((r) => (
        <button
          key={r}
          type="button"
          onClick={() => api.setViewRole(r)}
          aria-pressed={role === r}
          className={cn(
            "rounded-md px-3 py-1 capitalize transition-colors",
            role === r
              ? "bg-white/[0.06] font-medium text-zinc-100"
              : "text-zinc-500 hover:text-zinc-300"
          )}
        >
          {r}
        </button>
      ))}
    </div>
  );
}
