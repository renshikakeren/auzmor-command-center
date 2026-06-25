"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/shared/glass-card";
import { HealthBadge } from "@/components/shared/health-badge";
import { PriorityPill } from "@/components/shared/priority-pill";
import { MemberAvatarStack } from "@/components/shared/member-avatar";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useStore } from "@/lib/store";
import { deadlineLabel } from "@/lib/format";
import type { Project } from "@/lib/types";

export function ProjectCard({ project }: { project: Project }) {
  const clients = useStore((s) => s.clients);
  const users = useStore((s) => s.users);
  const blockers = useStore((s) => s.blockers);
  const client = clients.find((c) => c.id === project.client_id);
  const memberObjs = project.members
    .map((id) => users.find((u) => u.id === id))
    .filter(Boolean) as { full_name: string; avatar_url: string | null }[];
  const openBlockers = blockers.filter(
    (b) => b.project_id === project.id && b.status === "open"
  ).length;

  return (
    <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2 }}>
      <Link href={`/projects/${project.id}`} className="block">
        <GlassCard className="p-6 h-full" hover={false}>
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[11px] font-semibold text-white shadow-inset"
                style={{
                  background: `linear-gradient(135deg, ${client?.color}40, ${client?.color}80)`,
                  border: `1px solid ${client?.color}40`,
                }}
              >
                {client?.name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")
                  .slice(0, 2)}
              </div>
              <div className="min-w-0">
                <div className="text-[10px] uppercase tracking-wider text-zinc-500">
                  {client?.name}
                </div>
                <div className="text-sm font-semibold text-zinc-100 truncate">
                  {project.name}
                </div>
              </div>
            </div>
            <HealthBadge health={project.health} size="sm" showLabel={false} />
          </div>

          <p className="text-[11px] text-zinc-500 line-clamp-2 mb-4 min-h-[2.4em]">
            {project.description}
          </p>

          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Progress
                value={project.progress_pct}
                className="flex-1"
                indicatorClassName={
                  project.health === "rose"
                    ? "bg-gradient-to-r from-rose-500 to-rose-400"
                    : project.health === "amber"
                      ? "bg-gradient-to-r from-amber-500 to-amber-400"
                      : "bg-gradient-to-r from-emerald-500 to-emerald-400"
                }
              />
              <span className="text-[11px] text-zinc-400 tabular-nums w-9 text-right">
                {project.progress_pct}%
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <MemberAvatarStack
                members={memberObjs.map((m) => ({
                  name: m.full_name,
                  avatar_url: m.avatar_url,
                }))}
                size="sm"
                max={4}
              />
              <PriorityPill priority={project.priority} size="sm" />
            </div>

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/[0.04]">
              <span className="text-[10px] text-zinc-500">
                {deadlineLabel(project.deadline)}
              </span>
              {openBlockers > 0 && (
                <Badge variant="rose">
                  {openBlockers} blocker{openBlockers > 1 ? "s" : ""}
                </Badge>
              )}
            </div>

            <div className="flex flex-wrap gap-1">
              {project.tags.slice(0, 3).map((t) => (
                <span
                  key={t}
                  className="text-[10px] px-1.5 py-0.5 rounded bg-white/[0.04] text-zinc-400 border border-white/[0.06]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </GlassCard>
      </Link>
    </motion.div>
  );
}
