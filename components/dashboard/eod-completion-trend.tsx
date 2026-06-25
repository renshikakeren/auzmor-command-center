"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { GlassCard } from "@/components/shared/glass-card";
import { useStore } from "@/lib/store";
import { fmtShort } from "@/lib/format";
import { useChartTheme } from "@/lib/use-chart-theme";

export function EodCompletionTrend() {
  const updates = useStore((s) => s.updates);
  const chart = useChartTheme();

  const data: { date: string; rate: number; submitted: number }[] = [];
  for (let i = 13; i >= 0; i--) {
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
    data.push({ date: fmtShort(d), rate, submitted });
  }

  const avg = Math.round(
    data.reduce((s, d) => s + d.rate, 0) / Math.max(data.length, 1)
  );

  return (
    <GlassCard className="p-6">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-sm font-semibold text-zinc-100">
            EOD Completion Rate
          </h3>
          <p className="text-[11px] text-zinc-500">
            Avg {avg}% over the last two weeks
          </p>
        </div>
        <span className="text-[10px] uppercase tracking-wider text-emerald-400">
          ↑ 12pt WoW
        </span>
      </div>
      <div className="h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: -24 }}>
            <defs>
              <linearGradient id="eod-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ff385c" stopOpacity={0.32} />
                <stop offset="100%" stopColor="#ff385c" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              vertical={false}
              stroke={chart.grid}
            />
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
              tickFormatter={(v) => `${v}%`}
            />
            <Tooltip
              contentStyle={{
                background: "rgba(10,10,12,0.95)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 10,
                fontSize: 11,
              }}
              labelStyle={{ color: "#fafafa" }}
              formatter={(v: number) => [`${v}%`, "Rate"]}
            />
            <Area
              type="monotone"
              dataKey="rate"
              stroke="#ff385c"
              strokeWidth={1.6}
              fill="url(#eod-grad)"
              animationDuration={1100}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
