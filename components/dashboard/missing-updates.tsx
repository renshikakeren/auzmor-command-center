"use client";

import { FileWarning, Plus } from "lucide-react";
import { GlassCard } from "@/components/shared/glass-card";
import { MemberAvatar } from "@/components/shared/member-avatar";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import { useEodModal } from "@/components/operations/eod-modal-provider";

export function MissingUpdates() {
  const updates = useStore((s) => s.updates);
  const users = useStore((s) => s.users);
  const { openEod } = useEodModal();

  const today = new Date().toDateString();
  const submittedIds = new Set(
    updates
      .filter((u) => new Date(u.date).toDateString() === today)
      .map((u) => u.author_id)
  );
  const missing = users.filter((u) => !submittedIds.has(u.id));

  return (
    <GlassCard className="p-6">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-sm font-semibold text-zinc-100">Missing EOD</h3>
          <p className="text-[11px] text-zinc-500">
            {missing.length} pending today
          </p>
        </div>
        <FileWarning className="h-3.5 w-3.5 text-amber-400" />
      </div>
      <div className="space-y-1.5">
        {missing.map((u) => (
          <div
            key={u.id}
            className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 transition-colors hover:bg-white/[0.025]"
          >
            <div className="flex items-center gap-2 min-w-0">
              <MemberAvatar name={u.full_name} size="xs" />
              <div className="min-w-0">
                <div className="text-xs text-zinc-200 truncate">
                  {u.full_name}
                </div>
                <div className="text-[10px] text-zinc-600">{u.role}</div>
              </div>
            </div>
            <span className="text-[10px] uppercase tracking-wider text-amber-400">
              Pending
            </span>
          </div>
        ))}
        {missing.length === 0 && (
          <div className="py-6 text-center text-[11px] text-emerald-400">
            All updates submitted today.
          </div>
        )}
      </div>
      <div className="mt-3">
        <Button
          variant="secondary"
          size="sm"
          className="w-full"
          onClick={openEod}
        >
          <Plus className="h-3 w-3" />
          Log an update
        </Button>
      </div>
    </GlassCard>
  );
}
