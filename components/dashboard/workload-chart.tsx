"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";
import { GlassCard } from "@/components/shared/glass-card";
import { useStore } from "@/lib/store";
import { useChartTheme } from "@/lib/use-chart-theme";

export function WorkloadChart() {
  const users = useStore((s) => s.users);
  const updates = useStore((s) => s.updates);
  const projects = useStore((s) => s.projects);
  const chart = useChartTheme();

  const data = users.slice(0, 7).map((u) => {
    const row: Record<string, string | number> = { name: u.full_name.split(" ")[0] };
    let total = 0;
    projects.slice(0, 4).forEach((p) => {
      const hrs = updates
        .filter((up) => up.author_id === u.id && up.project_id === p.id)
        .reduce((s, x) => s + x.hours, 0);
      row[p.name.slice(0, 18)] = Math.round(hrs);
      total += hrs;
    });
    row.__total = Math.round(total);
    return row;
  });

  const projectKeys = projects.slice(0, 4).map((p) => p.name.slice(0, 18));
  const colors = ["#ff385c", "#3b82f6", "#a855f7", "#f59e0b"];

  return (
    <GlassCard className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-zinc-100">
            Team Workload — last 14 days
          </h3>
          <p className="text-[11px] text-zinc-500">Hours logged per person, by project</p>
        </div>
      </div>
      <div className="h-[240px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
            <CartesianGrid
              vertical={false}
              stroke={chart.grid}
            />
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
            <Tooltip
              cursor={{ fill: chart.cursor }}
              contentStyle={{
                background: "rgba(10,10,12,0.95)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 10,
                fontSize: 11,
              }}
              labelStyle={{ color: "#fafafa", fontWeight: 600 }}
            />
            <Legend
              iconType="circle"
              iconSize={6}
              wrapperStyle={{ fontSize: 10, color: "#a1a1aa", paddingTop: 4 }}
            />
            {projectKeys.map((key, i) => (
              <Bar
                key={key}
                dataKey={key}
                stackId="a"
                fill={colors[i]}
                radius={i === projectKeys.length - 1 ? [4, 4, 0, 0] : 0}
                animationDuration={800}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
