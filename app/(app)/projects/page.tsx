"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { SectionHeader } from "@/components/shared/section-header";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectFilters, type ProjectFiltersState } from "@/components/projects/project-filters";
import { NewProjectDialog } from "@/components/projects/new-project-dialog";
import { useStore } from "@/lib/store";
import { GlassCard } from "@/components/shared/glass-card";
import { HealthBadge } from "@/components/shared/health-badge";
import { PriorityPill } from "@/components/shared/priority-pill";
import { StatusPill } from "@/components/shared/status-pill";
import { MemberAvatarStack } from "@/components/shared/member-avatar";
import { Progress } from "@/components/ui/progress";
import { deadlineLabel } from "@/lib/format";
import { EmptyState } from "@/components/shared/empty-state";
import { FolderKanban } from "lucide-react";

export default function ProjectsPage() {
  return (
    <React.Suspense fallback={null}>
      <ProjectsView />
    </React.Suspense>
  );
}

function ProjectsView() {
  const params = useSearchParams();
  const initialHealth = params.get("health") ?? "all";
  const projects = useStore((s) => s.projects);
  const clients = useStore((s) => s.clients);
  const users = useStore((s) => s.users);

  const [filters, setFilters] = React.useState<ProjectFiltersState>({
    q: "",
    client: "all",
    status: "all",
    health: initialHealth.includes(",") ? "all" : initialHealth,
    priority: "all",
    sort: "deadline",
    view: "grid",
  });
  const [newOpen, setNewOpen] = React.useState(false);

  const filtered = React.useMemo(() => {
    const healthSet = initialHealth.includes(",")
      ? new Set(initialHealth.split(","))
      : null;
    return projects
      .filter((p) => {
        if (filters.q) {
          const q = filters.q.toLowerCase();
          if (
            !p.name.toLowerCase().includes(q) &&
            !p.tags.some((t) => t.toLowerCase().includes(q))
          )
            return false;
        }
        if (filters.client !== "all" && p.client_id !== filters.client)
          return false;
        if (filters.status !== "all" && p.status !== filters.status)
          return false;
        if (filters.health !== "all" && p.health !== filters.health)
          return false;
        if (healthSet && !healthSet.has(p.health)) return false;
        if (filters.priority !== "all" && p.priority !== filters.priority)
          return false;
        return true;
      })
      .sort((a, b) => {
        switch (filters.sort) {
          case "name":
            return a.name.localeCompare(b.name);
          case "progress":
            return b.progress_pct - a.progress_pct;
          case "health":
            return (
              ["rose", "amber", "green"].indexOf(a.health) -
              ["rose", "amber", "green"].indexOf(b.health)
            );
          default:
            return (
              new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
            );
        }
      });
  }, [projects, filters, initialHealth]);

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Portfolio"
        title="Projects"
        description={`${projects.length} active engagements across ${clients.length} clients.`}
      />

      <ProjectFilters
        state={filters}
        onChange={setFilters}
        onNew={() => setNewOpen(true)}
      />

      {filtered.length === 0 ? (
        <GlassCard className="p-6">
          <EmptyState
            icon={FolderKanban}
            title="No projects match your filters"
            description="Try clearing the filter set or creating a new project."
          />
        </GlassCard>
      ) : filters.view === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      ) : (
        <GlassCard className="overflow-hidden">
          <table className="w-full text-xs">
            <thead className="text-[10px] uppercase tracking-wider text-zinc-500 border-b border-white/[0.04]">
              <tr>
                <th className="text-left px-4 py-3 font-medium">Project</th>
                <th className="text-left px-4 py-3 font-medium">Client</th>
                <th className="text-left px-4 py-3 font-medium">Status</th>
                <th className="text-left px-4 py-3 font-medium">Priority</th>
                <th className="text-left px-4 py-3 font-medium">Health</th>
                <th className="text-left px-4 py-3 font-medium">Progress</th>
                <th className="text-left px-4 py-3 font-medium">Team</th>
                <th className="text-right px-4 py-3 font-medium">Deadline</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => {
                const client = clients.find((c) => c.id === p.client_id);
                const memberObjs = p.members
                  .map((id) => users.find((u) => u.id === id))
                  .filter(Boolean) as { full_name: string; avatar_url: string | null }[];
                return (
                  <tr
                    key={p.id}
                    className="border-b border-white/[0.03] hover:bg-white/[0.018] transition-colors"
                  >
                    <td className="px-4 py-3">
                      <Link
                        href={`/projects/${p.id}`}
                        className="font-medium text-zinc-100 hover:text-emerald-400"
                      >
                        {p.name}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-zinc-400">{client?.name}</td>
                    <td className="px-4 py-3">
                      <StatusPill status={p.status} size="sm" />
                    </td>
                    <td className="px-4 py-3">
                      <PriorityPill priority={p.priority} size="sm" />
                    </td>
                    <td className="px-4 py-3">
                      <HealthBadge health={p.health} size="sm" />
                    </td>
                    <td className="px-4 py-3 min-w-[140px]">
                      <div className="flex items-center gap-2">
                        <Progress
                          value={p.progress_pct}
                          className="flex-1"
                        />
                        <span className="tabular-nums text-zinc-500 w-7 text-right">
                          {p.progress_pct}%
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <MemberAvatarStack
                        members={memberObjs.map((m) => ({
                          name: m.full_name,
                          avatar_url: m.avatar_url,
                        }))}
                        size="xs"
                        max={4}
                      />
                    </td>
                    <td className="px-4 py-3 text-right text-zinc-400 tabular-nums">
                      {deadlineLabel(p.deadline)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </GlassCard>
      )}

      <NewProjectDialog open={newOpen} onOpenChange={setNewOpen} />
    </div>
  );
}
