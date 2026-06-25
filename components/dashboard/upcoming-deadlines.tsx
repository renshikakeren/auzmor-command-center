"use client";

import Link from "next/link";
import { CalendarClock } from "lucide-react";
import { GlassCard } from "@/components/shared/glass-card";
import { HealthBadge } from "@/components/shared/health-badge";
import { useStore } from "@/lib/store";
import { deadlineLabel, daysUntil } from "@/lib/format";
import { cn } from "@/lib/utils";

export function UpcomingDeadlines() {
  const projects = useStore((s) => s.projects);
  const deliverables = useStore((s) => s.deliverables);

  const items = [
    ...projects.map((p) => ({
      id: p.id,
      label: p.name,
      kind: "Project",
      deadline: p.deadline,
      link: `/projects/${p.id}`,
      health: p.health,
      done: p.status === "Done",
    })),
    ...deliverables.map((d) => ({
      id: d.id,
      label: d.title,
      kind: "Deliverable",
      deadline: d.due_date,
      link: `/projects/${d.project_id}`,
      health: undefined,
      done: d.status === "Done",
    })),
  ]
    .filter((i) => !i.done)
    .sort(
      (a, b) =>
        new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
    )
    .slice(0, 6);

  return (
    <GlassCard className="p-6">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-sm font-semibold text-zinc-100">
            Upcoming Deadlines
          </h3>
          <p className="text-[11px] text-zinc-500">
            Next {items.length} across portfolio
          </p>
        </div>
        <CalendarClock className="h-3.5 w-3.5 text-zinc-500" />
      </div>
      <div className="space-y-1.5">
        {items.map((it) => {
          const days = daysUntil(it.deadline);
          const tone =
            days < 0
              ? "text-rose-300"
              : days < 3
                ? "text-amber-300"
                : "text-zinc-400";
          return (
            <Link
              key={it.id}
              href={it.link}
              className="group flex items-center justify-between gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-white/[0.025]"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-zinc-200 truncate">
                    {it.label}
                  </span>
                  {it.health && <HealthBadge health={it.health} size="sm" showLabel={false} pulse={false} />}
                </div>
                <div className="text-[10px] text-zinc-600 mt-0.5">
                  {it.kind}
                </div>
              </div>
              <span className={cn("text-[11px] tabular-nums shrink-0", tone)}>
                {deadlineLabel(it.deadline)}
              </span>
            </Link>
          );
        })}
      </div>
    </GlassCard>
  );
}
