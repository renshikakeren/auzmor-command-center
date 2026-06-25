"use client";

import * as React from "react";
import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Circle,
  Clock,
  AlertOctagon,
  ListChecks,
  MessageSquare,
  Sparkles,
  GitBranch,
} from "lucide-react";
import { GlassCard } from "@/components/shared/glass-card";
import { HealthBadge } from "@/components/shared/health-badge";
import { PriorityPill } from "@/components/shared/priority-pill";
import { StatusPill } from "@/components/shared/status-pill";
import { MemberAvatar, MemberAvatarStack } from "@/components/shared/member-avatar";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useStore } from "@/lib/store";
import { fmtDate, fmtShort, deadlineLabel, timeAgo, hoursLabel } from "@/lib/format";
import { getProjectSummary } from "@/lib/data/ai-summaries";

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const project = useStore((s) => s.projects.find((p) => p.id === id));
  const clients = useStore((s) => s.clients);
  const users = useStore((s) => s.users);
  const tasks = useStore((s) =>
    s.tasks.filter((t) => t.project_id === id)
  );
  const updates = useStore((s) =>
    s.updates.filter((u) => u.project_id === id)
  );
  const blockers = useStore((s) =>
    s.blockers.filter((b) => b.project_id === id)
  );
  const meetings = useStore((s) =>
    s.meetings.filter((m) => m.project_id === id)
  );
  const deliverables = useStore((s) =>
    s.deliverables.filter((d) => d.project_id === id)
  );
  const dependencies = useStore((s) =>
    s.dependencies.filter((d) => d.project_id === id)
  );
  const allProjects = useStore((s) => s.projects);

  if (!project) return notFound();

  const client = clients.find((c) => c.id === project.client_id);
  const memberObjs = project.members
    .map((mid) => users.find((u) => u.id === mid))
    .filter(Boolean) as {
    id: string;
    full_name: string;
    role: string;
    avatar_url: string | null;
  }[];

  const ai = getProjectSummary(project.id);
  const openBlockers = blockers.filter((b) => b.status === "open");
  const sortedUpdates = [...updates].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="space-y-6">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-200"
      >
        <ArrowLeft className="h-3 w-3" />
        All projects
      </Link>

      {/* Header */}
      <GlassCard className="p-6">
        <div className="flex flex-wrap items-start gap-4">
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-sm font-semibold text-white"
            style={{
              background: `linear-gradient(135deg, ${client?.color}40, ${client?.color}90)`,
              border: `1px solid ${client?.color}50`,
            }}
          >
            {client?.name
              .split(" ")
              .map((w) => w[0])
              .join("")
              .slice(0, 2)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] uppercase tracking-wider text-zinc-500">
                {client?.name}
              </span>
              <span className="text-zinc-700">·</span>
              <span className="text-[11px] text-zinc-500">
                Requested by {project.requested_by}
              </span>
            </div>
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-50">
              {project.name}
            </h1>
            <p className="mt-2 text-sm text-zinc-400 max-w-3xl">
              {project.description}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <HealthBadge health={project.health} />
              <StatusPill status={project.status} />
              <PriorityPill priority={project.priority} />
              {project.tags.map((t) => (
                <Badge key={t} variant="outline">
                  {t}
                </Badge>
              ))}
            </div>
          </div>
          <div className="flex flex-col items-end gap-2 min-w-[180px]">
            <Button variant="primary" size="sm">
              <MessageSquare className="h-3 w-3" /> New Update
            </Button>
            <div className="text-right">
              <div className="text-[10px] uppercase tracking-wider text-zinc-500">
                Deadline
              </div>
              <div className="text-sm font-semibold text-zinc-100">
                {fmtDate(project.deadline)}
              </div>
              <div className="text-[11px] text-zinc-500 tabular-nums">
                {deadlineLabel(project.deadline)}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <div className="text-[10px] uppercase tracking-wider text-zinc-500 mb-1">
              Progress
            </div>
            <div className="flex items-center gap-2">
              <Progress value={project.progress_pct} className="flex-1" />
              <span className="text-sm tabular-nums text-zinc-200 w-10 text-right">
                {project.progress_pct}%
              </span>
            </div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-wider text-zinc-500 mb-1">
              Team
            </div>
            <MemberAvatarStack
              members={memberObjs.map((m) => ({
                name: m.full_name,
                avatar_url: m.avatar_url,
              }))}
              size="default"
              max={5}
            />
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-wider text-zinc-500 mb-1">
              Open Blockers
            </div>
            <div className="flex items-center gap-1.5">
              <AlertOctagon
                className={`h-3.5 w-3.5 ${openBlockers.length > 0 ? "text-rose-400" : "text-zinc-600"}`}
              />
              <span className="text-sm font-semibold text-zinc-100">
                {openBlockers.length}
              </span>
            </div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-wider text-zinc-500 mb-1">
              Started
            </div>
            <div className="text-sm text-zinc-200">
              {fmtShort(project.start_date)}
            </div>
          </div>
        </div>
      </GlassCard>

      {/* AI summary */}
      {ai && (
        <GlassCard className="p-6 shimmer-border">
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500/30 to-blue-500/30 border border-emerald-500/30">
              <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-medium uppercase tracking-wider text-emerald-400/80">
                  AI Project Brief
                </span>
                <span className="text-[10px] text-zinc-600">·</span>
                <span className="text-[10px] text-zinc-500">
                  Generated {timeAgo(ai.generated_at)}
                </span>
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed">{ai.body}</p>
            </div>
          </div>
        </GlassCard>
      )}

      {/* Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="updates">
            Updates ({updates.length})
          </TabsTrigger>
          <TabsTrigger value="blockers">
            Blockers ({blockers.length})
          </TabsTrigger>
          <TabsTrigger value="tasks">Tasks ({tasks.length})</TabsTrigger>
          <TabsTrigger value="meetings">Meetings ({meetings.length})</TabsTrigger>
        </TabsList>

        {/* Overview */}
        <TabsContent value="overview">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 space-y-4">
              <GlassCard className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-zinc-100">
                    Deliverables
                  </h3>
                  <span className="text-[11px] text-zinc-500 tabular-nums">
                    {deliverables.filter((d) => d.status === "Done").length} /{" "}
                    {deliverables.length} complete
                  </span>
                </div>
                <div className="space-y-2">
                  {deliverables.map((d) => (
                    <div
                      key={d.id}
                      className="flex items-center gap-3 rounded-lg border border-white/[0.04] bg-white/[0.012] px-3 py-2.5"
                    >
                      {d.status === "Done" ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                      ) : d.status === "In Progress" ? (
                        <Clock className="h-3.5 w-3.5 text-blue-400 shrink-0" />
                      ) : (
                        <Circle className="h-3.5 w-3.5 text-zinc-600 shrink-0" />
                      )}
                      <span className="flex-1 text-sm text-zinc-200">
                        {d.title}
                      </span>
                      <span className="text-[11px] tabular-nums text-zinc-500">
                        {deadlineLabel(d.due_date)}
                      </span>
                    </div>
                  ))}
                </div>
              </GlassCard>

              <GlassCard className="p-6">
                <h3 className="text-sm font-semibold text-zinc-100 mb-3 flex items-center gap-2">
                  <GitBranch className="h-3.5 w-3.5" /> Dependencies
                </h3>
                {dependencies.length === 0 ? (
                  <div className="text-[11px] text-zinc-500">
                    No upstream dependencies.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {dependencies.map((dep) => {
                      const depProject = allProjects.find(
                        (p) => p.id === dep.depends_on_project_id
                      );
                      if (!depProject) return null;
                      return (
                        <Link
                          key={dep.id}
                          href={`/projects/${depProject.id}`}
                          className="flex items-center gap-3 rounded-lg border border-white/[0.04] px-3 py-2.5 transition-colors hover:bg-white/[0.025]"
                        >
                          <HealthBadge
                            health={depProject.health}
                            size="sm"
                            showLabel={false}
                          />
                          <span className="text-sm text-zinc-200">
                            {depProject.name}
                          </span>
                          <span className="text-[11px] text-zinc-500 ml-auto">
                            {dep.note}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </GlassCard>
            </div>

            <div className="space-y-4">
              <GlassCard className="p-6">
                <h3 className="text-sm font-semibold text-zinc-100 mb-3">
                  Team
                </h3>
                <div className="space-y-2">
                  {memberObjs.map((m) => (
                    <div
                      key={m.id}
                      className="flex items-center gap-2.5 rounded-lg px-2 py-2 hover:bg-white/[0.025]"
                    >
                      <MemberAvatar name={m.full_name} size="sm" />
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-medium text-zinc-200 truncate">
                          {m.full_name}
                        </div>
                        <div className="text-[10px] text-zinc-500">
                          {m.role}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>

              <GlassCard className="p-6">
                <h3 className="text-sm font-semibold text-zinc-100 mb-3">
                  Key Dates
                </h3>
                <div className="space-y-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-500">Started</span>
                    <span className="text-zinc-200">
                      {fmtDate(project.start_date)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-500">Deadline</span>
                    <span className="text-zinc-200">
                      {fmtDate(project.deadline)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-500">Days remaining</span>
                    <span className="text-zinc-200 tabular-nums">
                      {deadlineLabel(project.deadline)}
                    </span>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </TabsContent>

        {/* Updates */}
        <TabsContent value="updates">
          <GlassCard className="p-6">
            <div className="relative space-y-4 pl-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-white/[0.08] before:to-transparent">
              {sortedUpdates.map((u) => {
                const author = users.find((x) => x.id === u.author_id);
                return (
                  <div key={u.id} className="relative">
                    <span className="absolute -left-[18px] top-1.5 flex h-2 w-2 rounded-full bg-emerald-500 ring-4 ring-zinc-950" />
                    <div className="flex items-center gap-2 mb-1.5">
                      <MemberAvatar
                        name={author?.full_name ?? ""}
                        size="xs"
                      />
                      <span className="text-xs font-medium text-zinc-200">
                        {author?.full_name}
                      </span>
                      <span className="text-[10px] text-zinc-600">·</span>
                      <span className="text-[10px] text-zinc-500">
                        {timeAgo(u.date)}
                      </span>
                      <StatusPill status={u.status} size="sm" />
                      <span className="text-[10px] text-zinc-500 ml-auto tabular-nums">
                        {hoursLabel(u.hours)}
                      </span>
                    </div>
                    <p className="text-sm text-zinc-300 leading-relaxed">
                      {u.body}
                    </p>
                    {u.next_steps && (
                      <div className="mt-2 rounded-lg border border-emerald-500/10 bg-emerald-500/[0.04] px-3 py-2">
                        <div className="text-[10px] uppercase tracking-wider text-emerald-400 mb-0.5">
                          Next
                        </div>
                        <div className="text-xs text-zinc-300">
                          {u.next_steps}
                        </div>
                      </div>
                    )}
                    {u.blockers_text && (
                      <div className="mt-2 rounded-lg border border-rose-500/10 bg-rose-500/[0.04] px-3 py-2">
                        <div className="text-[10px] uppercase tracking-wider text-rose-400 mb-0.5">
                          Blocker note
                        </div>
                        <div className="text-xs text-zinc-300">
                          {u.blockers_text}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
              {sortedUpdates.length === 0 && (
                <div className="text-xs text-zinc-500 py-6">
                  No updates yet.
                </div>
              )}
            </div>
          </GlassCard>
        </TabsContent>

        {/* Blockers */}
        <TabsContent value="blockers">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {blockers.map((b) => {
              const reporter = users.find((u) => u.id === b.reporter_id);
              return (
                <GlassCard key={b.id} className="p-4">
                  <div className="flex items-start gap-3">
                    <AlertOctagon
                      className={`h-4 w-4 shrink-0 mt-0.5 ${b.severity === "Critical" ? "text-rose-400" : b.severity === "High" ? "text-amber-400" : "text-zinc-400"}`}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-zinc-100">
                          {b.title}
                        </span>
                        <Badge
                          variant={
                            b.status === "open"
                              ? "rose"
                              : b.status === "mitigated"
                                ? "amber"
                                : "emerald"
                          }
                        >
                          {b.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed">
                        {b.description}
                      </p>
                      <div className="mt-2 flex items-center gap-2 text-[10px] text-zinc-500">
                        <MemberAvatar
                          name={reporter?.full_name ?? ""}
                          size="xs"
                        />
                        <span>{reporter?.full_name}</span>
                        <span>·</span>
                        <span>opened {timeAgo(b.opened_at)}</span>
                        {b.resolved_at && (
                          <>
                            <span>·</span>
                            <span className="text-emerald-400">
                              resolved {timeAgo(b.resolved_at)}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </GlassCard>
              );
            })}
            {blockers.length === 0 && (
              <GlassCard className="p-6 md:col-span-2 text-center text-xs text-zinc-500">
                No blockers on this project.
              </GlassCard>
            )}
          </div>
        </TabsContent>

        {/* Tasks */}
        <TabsContent value="tasks">
          <GlassCard className="overflow-hidden">
            <table className="w-full text-xs">
              <thead className="text-[10px] uppercase tracking-wider text-zinc-500 border-b border-white/[0.04]">
                <tr>
                  <th className="text-left px-4 py-3 font-medium">Task</th>
                  <th className="text-left px-4 py-3 font-medium">Assignee</th>
                  <th className="text-left px-4 py-3 font-medium">Status</th>
                  <th className="text-left px-4 py-3 font-medium">Priority</th>
                  <th className="text-left px-4 py-3 font-medium">Hours</th>
                  <th className="text-right px-4 py-3 font-medium">Due</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((t) => {
                  const assignee = users.find((u) => u.id === t.assignee_id);
                  return (
                    <tr
                      key={t.id}
                      className="border-b border-white/[0.03] hover:bg-white/[0.018] transition-colors"
                    >
                      <td className="px-4 py-3 text-zinc-100">{t.title}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <MemberAvatar
                            name={assignee?.full_name ?? ""}
                            size="xs"
                          />
                          <span className="text-zinc-400">
                            {assignee?.full_name.split(" ")[0]}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <StatusPill status={t.status} size="sm" />
                      </td>
                      <td className="px-4 py-3">
                        <PriorityPill priority={t.priority} size="sm" />
                      </td>
                      <td className="px-4 py-3 text-zinc-400 tabular-nums">
                        {t.hours_logged}h / {t.hours_estimate}h
                      </td>
                      <td className="px-4 py-3 text-right text-zinc-400 tabular-nums">
                        {deadlineLabel(t.due_date)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </GlassCard>
        </TabsContent>

        {/* Meetings */}
        <TabsContent value="meetings">
          <div className="space-y-3">
            {meetings.map((m) => (
              <GlassCard key={m.id} className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-sm font-semibold text-zinc-100">
                    {m.title}
                  </span>
                  <span className="text-[10px] text-zinc-500 ml-auto">
                    {fmtDate(m.scheduled_at, "EEE MMM d · h:mm a")}
                  </span>
                </div>
                <p className="text-xs text-zinc-400 mb-3">{m.notes}</p>
                {m.decisions.length > 0 && (
                  <div className="border-t border-white/[0.04] pt-3">
                    <div className="text-[10px] uppercase tracking-wider text-emerald-400 mb-1.5">
                      Decisions
                    </div>
                    <ul className="space-y-1">
                      {m.decisions.map((d, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-xs text-zinc-300"
                        >
                          <ListChecks className="h-3 w-3 mt-0.5 text-emerald-400 shrink-0" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </GlassCard>
            ))}
            {meetings.length === 0 && (
              <GlassCard className="p-6 text-center text-xs text-zinc-500">
                No meetings yet.
              </GlassCard>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
