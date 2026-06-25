"use client";

import Link from "next/link";
import { ArrowUpRight, AlertOctagon } from "lucide-react";
import { GlassCard } from "@/components/shared/glass-card";
import { HealthBadge } from "@/components/shared/health-badge";
import { MemberAvatarStack } from "@/components/shared/member-avatar";
import { Progress } from "@/components/ui/progress";
import { useStore } from "@/lib/store";
import { deadlineLabel } from "@/lib/format";

export function ProjectsAtRisk() {
  const projects = useStore((s) => s.projects);
  const users = useStore((s) => s.users);
  const blockers = useStore((s) => s.blockers);
  // "At risk" === health flagged Red, so this list agrees with the At Risk
  // KPI and the AI Executive Summary (two projects).
  const atRisk = projects.filter(
    (p) => p.health === "rose" && p.status !== "Done"
  );

  return (
    <GlassCard className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-zinc-100">
            Projects at risk
          </h3>
          <p className="text-[11px] text-zinc-500">
            {atRisk.length} project{atRisk.length === 1 ? "" : "s"} need attention
          </p>
        </div>
        <Link
          href="/projects?health=rose,amber"
          className="text-[11px] text-zinc-400 hover:text-zinc-200 flex items-center gap-1"
        >
          See all <ArrowUpRight className="h-3 w-3" />
        </Link>
      </div>

      <div className="space-y-2.5">
        {atRisk.map((p) => {
          const memberObjs = p.members
            .map((id) => users.find((u) => u.id === id))
            .filter(Boolean) as { full_name: string; avatar_url: string | null }[];
          const projectBlockers = blockers.filter(
            (b) => b.project_id === p.id && b.status === "open"
          );
          return (
            <Link
              key={p.id}
              href={`/projects/${p.id}`}
              className="group block rounded-xl border border-white/[0.04] bg-white/[0.012] p-3 transition-colors hover:bg-white/[0.025] hover:border-white/[0.08]"
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-zinc-100 truncate">
                      {p.name}
                    </span>
                    <HealthBadge health={p.health} size="sm" />
                  </div>
                  {projectBlockers.length > 0 && (
                    <div className="flex items-center gap-1 text-[11px] text-rose-300">
                      <AlertOctagon className="h-3 w-3" />
                      {projectBlockers.length} open blocker
                      {projectBlockers.length > 1 ? "s" : ""}
                      {projectBlockers.find((b) => b.severity === "Critical") &&
                        " · critical"}
                    </div>
                  )}
                </div>
                <span className="text-[11px] text-zinc-500 tabular-nums shrink-0">
                  {deadlineLabel(p.deadline)}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Progress
                  value={p.progress_pct}
                  className="flex-1"
                  indicatorClassName={
                    p.health === "rose"
                      ? "bg-gradient-to-r from-rose-500 to-rose-400"
                      : p.health === "amber"
                        ? "bg-gradient-to-r from-amber-500 to-amber-400"
                        : "bg-gradient-to-r from-emerald-500 to-emerald-400"
                  }
                />
                <span className="text-[11px] text-zinc-500 tabular-nums w-8 text-right">
                  {p.progress_pct}%
                </span>
                <MemberAvatarStack
                  members={memberObjs.map((m) => ({
                    name: m.full_name,
                    avatar_url: m.avatar_url,
                  }))}
                  size="xs"
                  max={4}
                />
              </div>
            </Link>
          );
        })}
        {atRisk.length === 0 && (
          <div className="py-10 text-center text-xs text-zinc-500">
            All projects on track — well done.
          </div>
        )}
      </div>
    </GlassCard>
  );
}
