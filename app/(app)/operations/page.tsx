"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { Plus, Search, Sparkles, Activity, AlertOctagon } from "lucide-react";
import { GlassCard } from "@/components/shared/glass-card";
import { SectionHeader } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StatusPill } from "@/components/shared/status-pill";
import { PriorityPill } from "@/components/shared/priority-pill";
import { MemberAvatar } from "@/components/shared/member-avatar";
import { EodFormDrawer } from "@/components/operations/eod-form-drawer";
import { useStore } from "@/lib/store";
import { fmtShort, hoursLabel, timeAgo } from "@/lib/format";
import type { Status, Priority } from "@/lib/constants";
import { AI_OPERATIONS } from "@/lib/data/ai-summaries";

export default function OperationsPage() {
  return (
    <React.Suspense fallback={null}>
      <OperationsView />
    </React.Suspense>
  );
}

function OperationsView() {
  const params = useSearchParams();
  const updates = useStore((s) => s.updates);
  const users = useStore((s) => s.users);
  const projects = useStore((s) => s.projects);
  const clients = useStore((s) => s.clients);
  const blockers = useStore((s) => s.blockers);

  const [q, setQ] = React.useState("");
  const [range, setRange] = React.useState("14");
  const [clientFilter, setClient] = React.useState("all");
  const [projectFilter, setProject] = React.useState("all");
  const [personFilter, setPerson] = React.useState(params.get("person") ?? "all");
  const [statusFilter, setStatus] = React.useState<"all" | Status>("all");
  const [priorityFilter, setPriority] = React.useState<"all" | Priority>(
    "all"
  );
  const [drawerOpen, setDrawerOpen] = React.useState(params.get("new") === "1");

  const filtered = React.useMemo(() => {
    const days = parseInt(range);
    const cutoff = Date.now() - days * 86400000;
    return updates
      .filter((u) => new Date(u.date).getTime() >= cutoff)
      .filter((u) => {
        if (q) {
          const lc = q.toLowerCase();
          const project = projects.find((p) => p.id === u.project_id);
          const author = users.find((x) => x.id === u.author_id);
          if (
            !u.body.toLowerCase().includes(lc) &&
            !u.next_steps.toLowerCase().includes(lc) &&
            !project?.name.toLowerCase().includes(lc) &&
            !author?.full_name.toLowerCase().includes(lc)
          )
            return false;
        }
        if (clientFilter !== "all") {
          const project = projects.find((p) => p.id === u.project_id);
          if (project?.client_id !== clientFilter) return false;
        }
        if (projectFilter !== "all" && u.project_id !== projectFilter)
          return false;
        if (personFilter !== "all" && u.author_id !== personFilter)
          return false;
        if (statusFilter !== "all" && u.status !== statusFilter) return false;
        if (priorityFilter !== "all" && u.priority !== priorityFilter)
          return false;
        return true;
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [
    updates,
    range,
    q,
    clientFilter,
    projectFilter,
    personFilter,
    statusFilter,
    priorityFilter,
    projects,
    users,
  ]);

  const totalHours = filtered.reduce((s, u) => s + u.hours, 0);
  const visibleBlockers = blockers.filter((b) =>
    filtered.some((u) => u.project_id === b.project_id)
  );

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Operations"
        title="Daily Operations"
        description="Replace the spreadsheet. Every project, every person, every update — searchable, filterable, AI-summarized."
        action={
          <Button variant="primary" size="sm" onClick={() => setDrawerOpen(true)}>
            <Plus className="h-3 w-3" /> New Update
          </Button>
        }
      />

      {/* AI summary strip */}
      <GlassCard className="p-4">
        <div className="flex items-start gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500/30 to-blue-500/30 border border-emerald-500/30">
            <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-[10px] uppercase tracking-wider text-emerald-400/80 font-medium">
                AI Operations Brief
              </span>
              <span className="text-[10px] text-zinc-500">·</span>
              <span className="text-[10px] text-zinc-500">
                Updated {timeAgo(AI_OPERATIONS.generated_at)}
              </span>
            </div>
            <p className="text-sm text-zinc-300">{AI_OPERATIONS.body}</p>
          </div>
          <div className="hidden md:flex items-center gap-6 pl-4 border-l border-white/[0.06]">
            <div>
              <div className="text-[10px] uppercase tracking-wider text-zinc-500">
                Updates
              </div>
              <div className="text-xl font-semibold text-zinc-100 tabular-nums">
                {filtered.length}
              </div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-wider text-zinc-500">
                Hours
              </div>
              <div className="text-xl font-semibold text-zinc-100 tabular-nums">
                {Math.round(totalHours)}
              </div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-wider text-zinc-500">
                Blockers
              </div>
              <div className="text-xl font-semibold text-rose-300 tabular-nums">
                {visibleBlockers.filter((b) => b.status === "open").length}
              </div>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-500 pointer-events-none" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search updates, projects, people…"
            className="pl-8"
          />
        </div>
        <Select value={range} onValueChange={setRange}>
          <SelectTrigger className="w-[130px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1">Today</SelectItem>
            <SelectItem value="3">Last 3 days</SelectItem>
            <SelectItem value="7">Last week</SelectItem>
            <SelectItem value="14">Last 2 weeks</SelectItem>
            <SelectItem value="30">Last month</SelectItem>
          </SelectContent>
        </Select>
        <Select value={clientFilter} onValueChange={setClient}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Client" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All clients</SelectItem>
            {clients.map((c) => (
              <SelectItem key={c.id} value={c.id}>
                {c.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={projectFilter} onValueChange={setProject}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Project" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All projects</SelectItem>
            {projects.map((p) => (
              <SelectItem key={p.id} value={p.id}>
                {p.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={personFilter} onValueChange={setPerson}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Person" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All people</SelectItem>
            {users.map((u) => (
              <SelectItem key={u.id} value={u.id}>
                {u.full_name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={statusFilter}
          onValueChange={(v) => setStatus(v as "all" | Status)}
        >
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All status</SelectItem>
            <SelectItem value="Not Started">Not Started</SelectItem>
            <SelectItem value="In Progress">In Progress</SelectItem>
            <SelectItem value="Review">Review</SelectItem>
            <SelectItem value="Blocked">Blocked</SelectItem>
            <SelectItem value="Done">Done</SelectItem>
          </SelectContent>
        </Select>
        <Select
          value={priorityFilter}
          onValueChange={(v) => setPriority(v as "all" | Priority)}
        >
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Priority" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All priority</SelectItem>
            <SelectItem value="Critical">Critical</SelectItem>
            <SelectItem value="High">High</SelectItem>
            <SelectItem value="Medium">Medium</SelectItem>
            <SelectItem value="Low">Low</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <GlassCard className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs min-w-[1100px]">
            <thead className="sticky top-0 z-10 bg-zinc-950/95 backdrop-blur-xl text-[10px] uppercase tracking-wider text-zinc-500 border-b border-white/[0.04]">
              <tr>
                <th className="text-left px-4 py-3 font-medium">Date</th>
                <th className="text-left px-4 py-3 font-medium">Client</th>
                <th className="text-left px-4 py-3 font-medium">Project</th>
                <th className="text-left px-4 py-3 font-medium">Requested By</th>
                <th className="text-left px-4 py-3 font-medium">Assigned To</th>
                <th className="text-left px-4 py-3 font-medium">EOD Update</th>
                <th className="text-left px-4 py-3 font-medium">Hours</th>
                <th className="text-left px-4 py-3 font-medium">Status</th>
                <th className="text-left px-4 py-3 font-medium">Priority</th>
                <th className="text-left px-4 py-3 font-medium">Next Steps</th>
                <th className="text-left px-4 py-3 font-medium">Blockers</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => {
                const project = projects.find((p) => p.id === u.project_id);
                const client = clients.find(
                  (c) => c.id === project?.client_id
                );
                const author = users.find((x) => x.id === u.author_id);
                return (
                  <tr
                    key={u.id}
                    className="border-b border-white/[0.03] hover:bg-white/[0.018] transition-colors align-top"
                  >
                    <td className="px-4 py-3 text-zinc-400 tabular-nums whitespace-nowrap">
                      {fmtShort(u.date)}
                    </td>
                    <td className="px-4 py-3 text-zinc-400 whitespace-nowrap">
                      {client?.name}
                    </td>
                    <td className="px-4 py-3 text-zinc-100 whitespace-nowrap">
                      {project?.name}
                    </td>
                    <td className="px-4 py-3 text-zinc-500">
                      {u.requested_by}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2 whitespace-nowrap">
                        <MemberAvatar
                          name={author?.full_name ?? ""}
                          size="xs"
                        />
                        <span className="text-zinc-300">
                          {author?.full_name.split(" ")[0]}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-zinc-300 max-w-[320px]">
                      <p className="line-clamp-2">{u.body}</p>
                    </td>
                    <td className="px-4 py-3 text-zinc-400 tabular-nums">
                      {hoursLabel(u.hours)}
                    </td>
                    <td className="px-4 py-3">
                      <StatusPill status={u.status} size="sm" />
                    </td>
                    <td className="px-4 py-3">
                      <PriorityPill priority={u.priority} size="sm" />
                    </td>
                    <td className="px-4 py-3 text-zinc-400 max-w-[220px]">
                      <p className="line-clamp-2">{u.next_steps}</p>
                    </td>
                    <td className="px-4 py-3 max-w-[220px]">
                      {u.blockers_text ? (
                        <p className="text-rose-300 text-[11px] line-clamp-2 flex items-start gap-1">
                          <AlertOctagon className="h-3 w-3 mt-0.5 shrink-0" />
                          {u.blockers_text}
                        </p>
                      ) : (
                        <span className="text-zinc-700">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={11} className="px-4 py-12 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <Activity className="h-5 w-5 text-zinc-600" />
                      <div className="text-xs text-zinc-500">
                        No updates match your filters.
                      </div>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </GlassCard>

      <EodFormDrawer open={drawerOpen} onOpenChange={setDrawerOpen} />
    </div>
  );
}
