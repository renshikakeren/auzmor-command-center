"use client";

import Link from "next/link";
import { Plus, ListChecks, AlertOctagon, ClipboardList } from "lucide-react";
import { GlassCard } from "@/components/shared/glass-card";
import { SectionHeader } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";
import { StatusPill } from "@/components/shared/status-pill";
import { PriorityPill } from "@/components/shared/priority-pill";
import { useStore } from "@/lib/store";
import { useEodModal } from "@/components/operations/eod-modal-provider";
import { deadlineLabel, daysUntil, fmtShort, hoursLabel, timeAgo } from "@/lib/format";
import type { Task } from "@/lib/types";

/**
 * Member view — a focused personal screen for the current demo user.
 * Shows only their slice (tasks, blockers, recent updates) from the existing
 * store data. No org-wide rollups. Manager dashboard is rendered separately
 * and is unchanged.
 */
export function MemberDashboard() {
  const me = useStore((s) => s.currentUser);
  const projects = useStore((s) => s.projects);
  const tasks = useStore((s) => s.tasks);
  const blockers = useStore((s) => s.blockers);
  const updates = useStore((s) => s.updates);
  const { openEod } = useEodModal();

  const projectName = (id: string) =>
    projects.find((p) => p.id === id)?.name ?? "—";

  // My Tasks shows only open (not-Done) work, sorted by urgency:
  // overdue first, then due today, then upcoming by soonest due date.
  // This keeps the list count equal to the "open" header and OPEN TASKS card.
  const urgencyRank = (t: Task) => {
    const d = daysUntil(t.due_date);
    return d < 0 ? 0 : d === 0 ? 1 : 2;
  };
  const myOpenTasks = tasks
    .filter((t) => t.assignee_id === me.id && t.status !== "Done")
    .sort((a, b) => {
      const ra = urgencyRank(a);
      const rb = urgencyRank(b);
      if (ra !== rb) return ra - rb;
      return new Date(a.due_date).getTime() - new Date(b.due_date).getTime();
    });

  // Single source of truth for "my blockers": formal blockers I reported plus
  // any of my tasks currently in "Blocked" status. The Open Blockers metric and
  // the list below both derive from this array, so the number and list agree.
  const myBlockerItems = [
    ...blockers
      .filter((b) => b.reporter_id === me.id && b.status !== "resolved")
      .sort(
        (a, b) =>
          new Date(b.opened_at).getTime() - new Date(a.opened_at).getTime()
      )
      .map((b) => ({
        id: b.id,
        title: b.title,
        severity: b.severity,
        project_id: b.project_id,
        meta: timeAgo(b.opened_at),
      })),
    ...tasks
      .filter((t) => t.assignee_id === me.id && t.status === "Blocked")
      .map((t) => ({
        id: t.id,
        title: t.title,
        severity: t.priority,
        project_id: t.project_id,
        meta: "Blocked task",
      })),
  ];

  const myUpdates = updates
    .filter((u) => u.author_id === me.id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const openTasks = myOpenTasks.length;
  const hours14 = myUpdates
    .filter((u) => Date.now() - new Date(u.date).getTime() <= 14 * 86400000)
    .reduce((sum, u) => sum + u.hours, 0);

  const firstName = me.full_name.split(" ")[0];

  const stats = [
    { label: "Open Tasks", value: String(openTasks) },
    { label: "Open Blockers", value: String(myBlockerItems.length) },
    { label: "Hours · 14d", value: hoursLabel(hours14) },
    { label: "My Updates", value: String(myUpdates.length) },
  ];

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Member Workspace"
        title="My Workspace"
        description={`Your personal view, ${firstName} — just your tasks, blockers, and updates.`}
        action={
          <Button variant="primary" size="sm" onClick={openEod}>
            <Plus className="h-3 w-3" /> Log my EOD update
          </Button>
        }
      />

      {/* Personal KPIs — my slice only */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {stats.map((s) => (
          <GlassCard key={s.label} className="p-4" hover={false}>
            <div className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
              {s.label}
            </div>
            <div className="mt-1 text-2xl font-semibold tracking-tight text-zinc-50 tabular-nums">
              {s.value}
            </div>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* My Tasks */}
        <div className="xl:col-span-2">
          <GlassCard className="p-6" hover={false}>
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-zinc-100">My Tasks</h3>
                <p className="text-[11px] text-zinc-500">{openTasks} open</p>
              </div>
              <ListChecks className="h-3.5 w-3.5 text-zinc-500" />
            </div>
            <div className="space-y-1.5">
              {myOpenTasks.length === 0 && (
                <p className="py-4 text-center text-xs text-zinc-500">
                  No open tasks — you&apos;re all caught up.
                </p>
              )}
              {myOpenTasks.map((t) => (
                <Link
                  key={t.id}
                  href={`/projects/${t.project_id}`}
                  className="group flex items-center justify-between gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-white/[0.025]"
                >
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xs text-zinc-200">
                      {t.title}
                    </div>
                    <div className="mt-0.5 text-[10px] text-zinc-600">
                      {projectName(t.project_id)}
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <PriorityPill priority={t.priority} size="sm" />
                    <StatusPill status={t.status} size="sm" />
                    {t.status !== "Done" && (
                      <span className="w-16 text-right text-[11px] tabular-nums text-zinc-500">
                        {deadlineLabel(t.due_date)}
                      </span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* My Blockers */}
        <GlassCard className="p-6" hover={false}>
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-zinc-100">
                My Blockers
              </h3>
              <p className="text-[11px] text-zinc-500">
                {myBlockerItems.length} active
              </p>
            </div>
            <AlertOctagon className="h-3.5 w-3.5 text-zinc-500" />
          </div>
          <div className="space-y-2">
            {myBlockerItems.length === 0 && (
              <p className="py-4 text-center text-xs text-zinc-500">
                No active blockers.
              </p>
            )}
            {myBlockerItems.map((b) => (
              <Link
                key={b.id}
                href={`/projects/${b.project_id}`}
                className="group block rounded-lg border border-white/[0.04] bg-white/[0.012] p-2.5 transition-colors hover:border-white/[0.08] hover:bg-white/[0.025]"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="line-clamp-1 text-xs text-zinc-200">
                    {b.title}
                  </span>
                  <PriorityPill priority={b.severity} size="sm" />
                </div>
                <div className="mt-1 text-[10px] text-zinc-600">
                  {projectName(b.project_id)} · {b.meta}
                </div>
              </Link>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* My Recent Updates */}
      <GlassCard className="p-6" hover={false}>
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-zinc-100">
              My Recent Updates
            </h3>
            <p className="text-[11px] text-zinc-500">Your latest EOD logs</p>
          </div>
          <ClipboardList className="h-3.5 w-3.5 text-zinc-500" />
        </div>
        <div className="space-y-2.5">
          {myUpdates.length === 0 && (
            <p className="py-4 text-center text-xs text-zinc-500">
              No updates yet — log your first EOD above.
            </p>
          )}
          {myUpdates.slice(0, 6).map((u) => (
            <div
              key={u.id}
              className="rounded-lg border border-white/[0.04] bg-white/[0.012] p-3"
            >
              <div className="mb-1 flex items-center justify-between gap-3">
                <span className="truncate text-xs font-medium text-zinc-100">
                  {projectName(u.project_id)}
                </span>
                <div className="flex shrink-0 items-center gap-2">
                  <StatusPill status={u.status} size="sm" />
                  <span className="text-[10px] tabular-nums text-zinc-600">
                    {fmtShort(u.date)} · {hoursLabel(u.hours)}
                  </span>
                </div>
              </div>
              <p className="line-clamp-2 text-[11px] text-zinc-400">{u.body}</p>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
