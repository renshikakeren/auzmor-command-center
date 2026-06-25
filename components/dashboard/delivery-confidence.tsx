"use client";

import {
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";
import { GlassCard } from "@/components/shared/glass-card";
import { useStore } from "@/lib/store";
import { deliveryConfidence } from "@/lib/health";
import { useChartTheme } from "@/lib/use-chart-theme";

export function DeliveryConfidence() {
  const projects = useStore((s) => s.projects);
  const confidence = deliveryConfidence(projects);
  const chart = useChartTheme();
  const color =
    confidence >= 75 ? "#ff385c" : confidence >= 60 ? "#f59e0b" : "#f43f5e";
  const data = [{ name: "confidence", value: confidence, fill: color }];

  return (
    <GlassCard className="p-6">
      <div className="mb-1 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-zinc-100">
            Delivery Confidence
          </h3>
          <p className="text-[11px] text-zinc-500">Portfolio-weighted</p>
        </div>
        <div className="text-[10px] uppercase tracking-wider text-zinc-600">
          Last 7d
        </div>
      </div>
      <div className="relative -mt-2 h-[180px]">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            innerRadius="72%"
            outerRadius="100%"
            data={data}
            startAngle={210}
            endAngle={-30}
            barSize={14}
          >
            <PolarAngleAxis
              type="number"
              domain={[0, 100]}
              tick={false}
              axisLine={false}
            />
            <RadialBar
              background={{ fill: chart.track }}
              dataKey="value"
              cornerRadius={8}
              animationDuration={1200}
            />
          </RadialBarChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <div className="text-3xl font-semibold tracking-tight text-zinc-50 tabular-nums">
            {confidence}
            <span className="text-base text-zinc-500">%</span>
          </div>
          <div className="text-[10px] uppercase tracking-wider text-zinc-500 mt-0.5">
            Confidence
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between text-[11px] mt-2">
        <span className="text-rose-400">↓ 6pt</span>
        <span className="text-zinc-500">vs last week</span>
      </div>
    </GlassCard>
  );
}
