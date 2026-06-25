"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  RefreshCcw,
  ArrowUpRight,
  AlertTriangle,
  TrendingDown,
  Users,
  Truck,
  ShieldAlert,
  Activity,
} from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { GlassCard } from "@/components/shared/glass-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AI_RISKS, AI_EXECUTIVE } from "@/lib/data/ai-summaries";
import { useStore } from "@/lib/store";
import { timeAgo } from "@/lib/format";
import { cn } from "@/lib/utils";

const CATEGORY_META: Record<
  string,
  { icon: typeof AlertTriangle; label: string; color: string }
> = {
  risk: { icon: ShieldAlert, label: "Risk", color: "rose" },
  workload: { icon: Users, label: "Workload", color: "amber" },
  delivery: { icon: Truck, label: "Delivery", color: "blue" },
  blockers: { icon: AlertTriangle, label: "Blockers", color: "rose" },
  operational: { icon: Activity, label: "Operational", color: "emerald" },
};

function pickCategory(title: string): keyof typeof CATEGORY_META {
  const t = title.toLowerCase();
  if (t.includes("workload") || t.includes("hours")) return "workload";
  if (t.includes("submission") || t.includes("delivery") || t.includes("deadline"))
    return "delivery";
  if (t.includes("blocker") || t.includes("dependency")) return "blockers";
  if (t.includes("eod") || t.includes("cycle")) return "operational";
  return "risk";
}

export default function AiInsightsPage() {
  const projects = useStore((s) => s.projects);
  const [filter, setFilter] = React.useState<string>("all");
  const [refreshing, setRefreshing] = React.useState(false);
  const [refreshKey, setRefreshKey] = React.useState(0);

  const refresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      setRefreshKey((k) => k + 1);
    }, 1200);
  };

  const categorized = AI_RISKS.map((r) => ({
    ...r,
    category: pickCategory(r.title),
  }));
  const filtered =
    filter === "all" ? categorized : categorized.filter((r) => r.category === filter);

  const categories = ["all", ...Object.keys(CATEGORY_META)];

  return (
    <div className="space-y-6" key={refreshKey}>
      <SectionHeader
        eyebrow="AI Insights"
        title="Operational Intelligence"
        description="AI-generated risk signal, workload analysis, blocker detection, and delivery prediction — refreshed continuously."
        action={
          <Button
            variant="primary"
            size="sm"
            onClick={refresh}
            disabled={refreshing}
          >
            <RefreshCcw
              className={`h-3 w-3 ${refreshing ? "animate-spin" : ""}`}
            />
            {refreshing ? "Refreshing…" : "Refresh insights"}
          </Button>
        }
      />

      {/* Top exec card */}
      <GlassCard className="p-6 shimmer-border">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/30 to-blue-500/30 border border-emerald-500/30">
            <Sparkles className="h-4 w-4 text-emerald-300" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-medium uppercase tracking-wider text-emerald-400/80">
                Executive insight
              </span>
              <span className="text-[10px] text-zinc-500">
                {timeAgo(AI_EXECUTIVE.generated_at)}
              </span>
            </div>
            <div className="text-sm font-semibold text-zinc-100 mb-1.5">
              {AI_EXECUTIVE.title}
            </div>
            <p className="text-sm text-zinc-400 line-clamp-3 leading-relaxed">
              {AI_EXECUTIVE.body}
            </p>
          </div>
          <div className="hidden md:flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5">
              <Badge variant="emerald">
                {AI_EXECUTIVE.metrics.delivery_confidence}% confidence
              </Badge>
            </div>
            <div className="flex items-center gap-1.5">
              <Badge variant="rose">
                <TrendingDown className="h-2.5 w-2.5" />{" "}
                {AI_EXECUTIVE.metrics.delta}pt
              </Badge>
            </div>
            <div className="flex items-center gap-1.5">
              <Badge variant="amber">
                {AI_EXECUTIVE.metrics.at_risk} at risk
              </Badge>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Category filters */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {categories.map((c) => {
          const meta = CATEGORY_META[c];
          return (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={cn(
                "shrink-0 inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
                filter === c
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                  : "border-white/[0.06] bg-white/[0.02] text-zinc-400 hover:bg-white/[0.04]"
              )}
            >
              {meta && <meta.icon className="h-3 w-3" />}
              {c === "all" ? "All insights" : meta?.label}
            </button>
          );
        })}
      </div>

      {/* Insight cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filtered.map((insight, i) => {
          const meta = CATEGORY_META[insight.category];
          const project = insight.scope_id
            ? projects.find((p) => p.id === insight.scope_id)
            : null;
          return (
            <motion.div
              key={insight.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
            >
              <GlassCard className="p-4 h-full">
                <div className="flex items-start gap-3">
                  <div
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border",
                      insight.severity === "critical"
                        ? "bg-rose-500/10 border-rose-500/20"
                        : insight.severity === "warning"
                          ? "bg-amber-500/10 border-amber-500/20"
                          : "bg-emerald-500/10 border-emerald-500/20"
                    )}
                  >
                    <meta.icon
                      className={cn(
                        "h-3.5 w-3.5",
                        insight.severity === "critical"
                          ? "text-rose-400"
                          : insight.severity === "warning"
                            ? "text-amber-400"
                            : "text-emerald-400"
                      )}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <Badge variant="outline">{meta.label}</Badge>
                      <span className="text-[10px] text-zinc-600">
                        {timeAgo(insight.generated_at)}
                      </span>
                    </div>
                    <div className="text-sm font-medium text-zinc-100 mb-1">
                      {insight.title}
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {insight.body}
                    </p>
                    <div className="flex items-center gap-2 mt-3 flex-wrap">
                      {project && (
                        <Link
                          href={`/projects/${project.id}`}
                          className="text-[11px] text-emerald-400 hover:underline flex items-center gap-1"
                        >
                          View source <ArrowUpRight className="h-3 w-3" />
                        </Link>
                      )}
                      <button className="text-[11px] text-zinc-500 hover:text-zinc-300">
                        Snooze
                      </button>
                      <button className="text-[11px] text-zinc-500 hover:text-zinc-300">
                        Dismiss
                      </button>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
