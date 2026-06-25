"use client";

import * as React from "react";
import Link from "next/link";
import { SectionHeader } from "@/components/shared/section-header";
import { GlassCard } from "@/components/shared/glass-card";
import { HealthBadge } from "@/components/shared/health-badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useStore } from "@/lib/store";
import { fmtShort } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useChartTheme } from "@/lib/use-chart-theme";

type Zoom = "week" | "month" | "quarter";

export default function TimelinePage() {
  const projects = useStore((s) => s.projects);
  const dependencies = useStore((s) => s.dependencies);
  const [zoom, setZoom] = React.useState<Zoom>("month");
  const chart = useChartTheme();

  const allStarts = projects.map((p) => new Date(p.start_date).getTime());
  const allEnds = projects.map((p) => new Date(p.deadline).getTime());
  const min = Math.min(...allStarts);
  const max = Math.max(...allEnds);
  const totalDays = Math.ceil((max - min) / 86400000);
  const dayWidth = zoom === "week" ? 24 : zoom === "month" ? 8 : 3;
  const width = totalDays * dayWidth + 100;

  const today = (Date.now() - min) / 86400000;

  // Build month markers
  const months: { x: number; label: string }[] = [];
  const start = new Date(min);
  start.setDate(1);
  let d = new Date(start);
  while (d.getTime() <= max + 30 * 86400000) {
    const x = ((d.getTime() - min) / 86400000) * dayWidth;
    months.push({ x, label: fmtShort(d) });
    d = new Date(d.getFullYear(), d.getMonth() + 1, 1);
  }

  const healthColor = (h: string) =>
    h === "green" ? "#ff385c" : h === "amber" ? "#f59e0b" : "#f43f5e";

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Timeline"
        title="Project Roadmap"
        description="Portfolio gantt with health-coded bars and dependency arrows."
        action={
          <Select value={zoom} onValueChange={(v) => setZoom(v as Zoom)}>
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">Week</SelectItem>
              <SelectItem value="month">Month</SelectItem>
              <SelectItem value="quarter">Quarter</SelectItem>
            </SelectContent>
          </Select>
        }
      />

      <GlassCard className="overflow-hidden">
        <div className="flex">
          {/* Sticky labels */}
          <div className="shrink-0 w-[260px] border-r border-white/[0.04] bg-zinc-950/40">
            <div className="h-10 border-b border-white/[0.04] flex items-center px-4 text-[10px] uppercase tracking-wider text-zinc-500">
              Project
            </div>
            {projects.map((p) => (
              <Link
                key={p.id}
                href={`/projects/${p.id}`}
                className="block h-12 border-b border-white/[0.04] flex items-center px-4 transition-colors hover:bg-white/[0.025]"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <HealthBadge
                    health={p.health}
                    size="sm"
                    showLabel={false}
                  />
                  <span className="text-xs font-medium text-zinc-100 truncate">
                    {p.name}
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Scrollable gantt */}
          <div className="flex-1 overflow-x-auto">
            <div style={{ width }} className="relative">
              {/* Header */}
              <div className="h-10 border-b border-white/[0.04] relative">
                {months.map((m, i) => (
                  <div
                    key={i}
                    className="absolute top-0 h-full border-l border-white/[0.04] pl-2 text-[10px] text-zinc-500"
                    style={{ left: m.x }}
                  >
                    {m.label}
                  </div>
                ))}
              </div>

              {/* Today line */}
              <div
                className="absolute top-10 bottom-0 w-px bg-emerald-500/40 z-10 pointer-events-none"
                style={{ left: today * dayWidth }}
              >
                <span className="absolute -top-0.5 -translate-x-1/2 rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] text-emerald-300 border border-emerald-500/30">
                  Today
                </span>
              </div>

              {/* Rows */}
              {projects.map((p, ri) => {
                const startX =
                  ((new Date(p.start_date).getTime() - min) / 86400000) *
                  dayWidth;
                const endX =
                  ((new Date(p.deadline).getTime() - min) / 86400000) *
                  dayWidth;
                const barWidth = Math.max(8, endX - startX);
                const progressWidth = (barWidth * p.progress_pct) / 100;
                return (
                  <div
                    key={p.id}
                    className="relative h-12 border-b border-white/[0.04]"
                  >
                    {/* lane bg */}
                    <div className="absolute inset-0 hover:bg-white/[0.018] transition-colors" />
                    {/* bar */}
                    <div
                      className="absolute top-2.5 h-7 rounded-md overflow-hidden border"
                      style={{
                        left: startX,
                        width: barWidth,
                        borderColor: `${healthColor(p.health)}40`,
                        background: `linear-gradient(135deg, ${healthColor(p.health)}18, ${healthColor(p.health)}30)`,
                      }}
                    >
                      <div
                        className="absolute inset-y-0 left-0"
                        style={{
                          width: progressWidth,
                          background: `linear-gradient(135deg, ${healthColor(p.health)}60, ${healthColor(p.health)}90)`,
                        }}
                      />
                      <div className="relative px-2 h-full flex items-center text-[10px] font-medium text-white whitespace-nowrap">
                        {p.progress_pct}% ·{" "}
                        <span className="opacity-80 ml-1">
                          {p.name.split(" ").slice(0, 3).join(" ")}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Dependency arrows */}
              <svg
                className="absolute top-10 left-0 pointer-events-none"
                width={width}
                height={projects.length * 48}
              >
                {dependencies.map((dep, i) => {
                  const fromIdx = projects.findIndex(
                    (p) => p.id === dep.depends_on_project_id
                  );
                  const toIdx = projects.findIndex(
                    (p) => p.id === dep.project_id
                  );
                  if (fromIdx === -1 || toIdx === -1) return null;
                  const fromProj = projects[fromIdx];
                  const toProj = projects[toIdx];
                  const fromX =
                    ((new Date(fromProj.deadline).getTime() - min) /
                      86400000) *
                    dayWidth;
                  const fromY = fromIdx * 48 + 24;
                  const toX =
                    ((new Date(toProj.start_date).getTime() - min) /
                      86400000) *
                    dayWidth;
                  const toY = toIdx * 48 + 24;
                  return (
                    <path
                      key={i}
                      d={`M ${fromX} ${fromY} C ${(fromX + toX) / 2} ${fromY} ${(fromX + toX) / 2} ${toY} ${toX} ${toY}`}
                      stroke={chart.connector}
                      strokeWidth={1}
                      fill="none"
                      strokeDasharray="3 3"
                    />
                  );
                })}
              </svg>
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
