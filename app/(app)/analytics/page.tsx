"use client";

import * as React from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Cell,
} from "recharts";
import { Download } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { GlassCard } from "@/components/shared/glass-card";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import { fmtShort } from "@/lib/format";
import { useChartTheme } from "@/lib/use-chart-theme";

export default function AnalyticsPage() {
  const chart = useChartTheme();
  const updates = useStore((s) => s.updates);
  const users = useStore((s) => s.users);
  const projects = useStore((s) => s.projects);
  const blockers = useStore((s) => s.blockers);
  const tasks = useStore((s) => s.tasks);

  // Productivity per person
  const productivity = users.slice(0, 7).map((u) => {
    const hours = updates
      .filter((up) => up.author_id === u.id)
      .reduce((s, x) => s + x.hours, 0);
    const completed = tasks.filter(
      (t) => t.assignee_id === u.id && t.status === "Done"
    ).length;
    return {
      name: u.full_name.split(" ")[0],
      hours: Math.round(hours),
      tasks: completed,
    };
  });

  // Completion trend (last 30 days)
  const completion: { date: string; done: number; opened: number }[] = [];
  for (let i = 29; i >= 0; i -= 3) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const cutoff = d.getTime();
    const done = updates.filter(
      (u) =>
        u.status === "Done" && new Date(u.date).getTime() <= cutoff
    ).length;
    const opened = updates.filter(
      (u) => new Date(u.date).getTime() <= cutoff
    ).length;
    completion.push({ date: fmtShort(d), done, opened });
  }

  // EOD rate by day
  const eodRate: { date: string; rate: number }[] = [];
  for (let i = 27; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    if (d.getDay() % 6 === 0) continue;
    const dateStr = d.toDateString();
    const submitted = new Set(
      updates
        .filter((u) => new Date(u.date).toDateString() === dateStr)
        .map((u) => u.author_id)
    ).size;
    const rate = Math.round((submitted / 8) * 100);
    eodRate.push({ date: fmtShort(d), rate });
  }

  // Risk trend
  const riskTrend: { date: string; risk: number }[] = [];
  for (let i = 27; i >= 0; i -= 2) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const open = blockers.filter(
      (b) =>
        new Date(b.opened_at).getTime() <= d.getTime() &&
        (!b.resolved_at || new Date(b.resolved_at).getTime() > d.getTime())
    ).length;
    riskTrend.push({ date: fmtShort(d), risk: open });
  }

  // Sprint performance per project
  const sprintPerf = projects.slice(0, 6).map((p) => ({
    name: p.name.split(" ").slice(0, 2).join(" "),
    planned: 100,
    actual: p.progress_pct,
  }));

  // Timeline adherence scatter: x = days into project, y = progress
  const adherence = projects.map((p) => {
    const elapsed =
      (Date.now() - new Date(p.start_date).getTime()) / 86400000;
    const total =
      (new Date(p.deadline).getTime() - new Date(p.start_date).getTime()) /
      86400000;
    return {
      x: Math.round((elapsed / total) * 100),
      y: p.progress_pct,
      name: p.name,
      health: p.health,
    };
  });
  const healthColor = (h: string) =>
    h === "green" ? "#ff385c" : h === "amber" ? "#f59e0b" : "#f43f5e";

  const tooltip = {
    contentStyle: {
      background: "rgba(10,10,12,0.95)",
      border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: 10,
      fontSize: 11,
    },
    labelStyle: { color: "#fafafa", fontWeight: 600 as const },
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Analytics"
        title="Operational Analytics"
        description="Cross-portfolio metrics — productivity, completion velocity, risk, EOD discipline, sprint performance."
        action={
          <Button variant="secondary" size="sm">
            <Download className="h-3 w-3" />
            Export CSV
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <GlassCard className="p-6">
          <h3 className="text-sm font-semibold text-zinc-100 mb-1">
            Team Productivity
          </h3>
          <p className="text-[11px] text-zinc-500 mb-3">
            Hours logged · tasks completed
          </p>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={productivity}>
                <CartesianGrid stroke={chart.grid} vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "#71717a", fontSize: 10 }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  tick={{ fill: "#71717a", fontSize: 10 }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip cursor={{ fill: chart.cursor }} {...tooltip} />
                <Legend
                  iconType="circle"
                  iconSize={6}
                  wrapperStyle={{ fontSize: 10, color: "#a1a1aa" }}
                />
                <Bar
                  dataKey="hours"
                  fill="#ff385c"
                  radius={[4, 4, 0, 0]}
                  animationDuration={900}
                />
                <Bar
                  dataKey="tasks"
                  fill="#3b82f6"
                  radius={[4, 4, 0, 0]}
                  animationDuration={900}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="text-sm font-semibold text-zinc-100 mb-1">
            Completion Trend
          </h3>
          <p className="text-[11px] text-zinc-500 mb-3">
            Cumulative updates · last 30 days
          </p>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={completion}>
                <CartesianGrid stroke={chart.grid} vertical={false} />
                <XAxis
                  dataKey="date"
                  tick={{ fill: "#71717a", fontSize: 10 }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  tick={{ fill: "#71717a", fontSize: 10 }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip {...tooltip} />
                <Legend
                  iconType="circle"
                  iconSize={6}
                  wrapperStyle={{ fontSize: 10, color: "#a1a1aa" }}
                />
                <Line
                  type="monotone"
                  dataKey="opened"
                  stroke="#3b82f6"
                  strokeWidth={1.6}
                  dot={false}
                  animationDuration={900}
                />
                <Line
                  type="monotone"
                  dataKey="done"
                  stroke="#ff385c"
                  strokeWidth={1.6}
                  dot={false}
                  animationDuration={900}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="text-sm font-semibold text-zinc-100 mb-1">
            EOD Completion Rate
          </h3>
          <p className="text-[11px] text-zinc-500 mb-3">
            Weekday-only · last 4 weeks
          </p>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={eodRate}>
                <defs>
                  <linearGradient id="eod-a" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ff385c" stopOpacity={0.32} />
                    <stop offset="100%" stopColor="#ff385c" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke={chart.grid} vertical={false} />
                <XAxis
                  dataKey="date"
                  tick={{ fill: "#71717a", fontSize: 10 }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  tick={{ fill: "#71717a", fontSize: 10 }}
                  tickLine={false}
                  axisLine={false}
                  domain={[0, 100]}
                />
                <Tooltip {...tooltip} formatter={(v: number) => `${v}%`} />
                <Area
                  type="monotone"
                  dataKey="rate"
                  stroke="#ff385c"
                  fill="url(#eod-a)"
                  strokeWidth={1.6}
                  animationDuration={900}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="text-sm font-semibold text-zinc-100 mb-1">
            Risk Trend
          </h3>
          <p className="text-[11px] text-zinc-500 mb-3">
            Open blockers · last 28 days
          </p>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={riskTrend}>
                <defs>
                  <linearGradient id="risk-a" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f43f5e" stopOpacity={0.32} />
                    <stop offset="100%" stopColor="#f43f5e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke={chart.grid} vertical={false} />
                <XAxis
                  dataKey="date"
                  tick={{ fill: "#71717a", fontSize: 10 }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  tick={{ fill: "#71717a", fontSize: 10 }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip {...tooltip} />
                <Area
                  type="monotone"
                  dataKey="risk"
                  stroke="#f43f5e"
                  fill="url(#risk-a)"
                  strokeWidth={1.6}
                  animationDuration={900}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="text-sm font-semibold text-zinc-100 mb-1">
            Sprint Performance
          </h3>
          <p className="text-[11px] text-zinc-500 mb-3">
            Planned vs actual progress
          </p>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sprintPerf}>
                <CartesianGrid stroke={chart.grid} vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "#71717a", fontSize: 10 }}
                  tickLine={false}
                  axisLine={false}
                  angle={-20}
                  height={50}
                />
                <YAxis
                  tick={{ fill: "#71717a", fontSize: 10 }}
                  tickLine={false}
                  axisLine={false}
                  domain={[0, 100]}
                />
                <Tooltip
                  cursor={{ fill: chart.cursor }}
                  {...tooltip}
                />
                <Legend
                  iconType="circle"
                  iconSize={6}
                  wrapperStyle={{ fontSize: 10, color: "#a1a1aa" }}
                />
                <Bar
                  dataKey="planned"
                  fill="rgba(255,255,255,0.06)"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="actual"
                  fill="#ff385c"
                  radius={[4, 4, 0, 0]}
                  animationDuration={900}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="text-sm font-semibold text-zinc-100 mb-1">
            Timeline Adherence
          </h3>
          <p className="text-[11px] text-zinc-500 mb-3">
            Time elapsed (%) vs progress (%) — above diagonal = ahead
          </p>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart>
                <CartesianGrid stroke={chart.grid} />
                <XAxis
                  type="number"
                  dataKey="x"
                  name="Time elapsed"
                  unit="%"
                  domain={[0, 110]}
                  tick={{ fill: "#71717a", fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="number"
                  dataKey="y"
                  name="Progress"
                  unit="%"
                  domain={[0, 110]}
                  tick={{ fill: "#71717a", fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ strokeDasharray: "3 3" }}
                  {...tooltip}
                  formatter={(v: number) => `${v}%`}
                />
                <Scatter data={adherence} animationDuration={900}>
                  {adherence.map((p, i) => (
                    <Cell key={i} fill={healthColor(p.health)} />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
