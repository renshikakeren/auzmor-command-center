"use client";

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { GlassCard } from "@/components/shared/glass-card";
import { useStore } from "@/lib/store";

export function HealthDistribution() {
  const projects = useStore((s) => s.projects);
  const greens = projects.filter((p) => p.health === "green").length;
  const ambers = projects.filter((p) => p.health === "amber").length;
  const roses = projects.filter((p) => p.health === "rose").length;
  const data = [
    { name: "On Track", value: greens, color: "#ff385c" },
    { name: "Attention", value: ambers, color: "#f59e0b" },
    { name: "At Risk", value: roses, color: "#f43f5e" },
  ];

  return (
    <GlassCard className="p-6">
      <div className="mb-1">
        <h3 className="text-sm font-semibold text-zinc-100">
          Project Health
        </h3>
        <p className="text-[11px] text-zinc-500">{projects.length} active</p>
      </div>
      <div className="relative h-[180px] -mt-1">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={52}
              outerRadius={70}
              paddingAngle={3}
              dataKey="value"
              animationDuration={1200}
              stroke="none"
            >
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <div className="text-2xl font-semibold tracking-tight text-zinc-50 tabular-nums">
            {projects.length}
          </div>
          <div className="text-[10px] uppercase tracking-wider text-zinc-500 mt-0.5">
            Projects
          </div>
        </div>
      </div>
      <div className="mt-2 space-y-1">
        {data.map((d) => (
          <div
            key={d.name}
            className="flex items-center justify-between text-[11px]"
          >
            <span className="flex items-center gap-2">
              <span
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ background: d.color }}
              />
              <span className="text-zinc-400">{d.name}</span>
            </span>
            <span className="text-zinc-200 tabular-nums font-medium">
              {d.value}
            </span>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
