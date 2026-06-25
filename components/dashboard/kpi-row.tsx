"use client";

import { motion } from "framer-motion";
import {
  FolderKanban,
  AlertTriangle,
  CalendarClock,
  FileWarning,
} from "lucide-react";
import { GlassCard } from "@/components/shared/glass-card";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

type Kpi = {
  label: string;
  value: number;
  suffix?: string;
  icon: typeof FolderKanban;
  tone: "neutral" | "good" | "warn" | "bad";
};

export function KpiRow() {
  const projects = useStore((s) => s.projects);
  const updates = useStore((s) => s.updates);
  const users = useStore((s) => s.users);
  const deliverables = useStore((s) => s.deliverables);

  const now = Date.now();

  // The portfolio is 7 projects — every widget agrees on this number.
  const active = projects.length;
  // "At risk" === health flagged Red, matching the AI summary and the
  // Projects-at-risk panel.
  const atRisk = projects.filter((p) => p.health === "rose").length;
  // "Delayed" reflects anything overdue and not yet done — projects and
  // their deliverables (e.g. the auth-handoff deliverable shown overdue in
  // Upcoming Deadlines).
  const delayed =
    projects.filter(
      (p) => new Date(p.deadline).getTime() < now && p.status !== "Done"
    ).length +
    deliverables.filter(
      (d) => new Date(d.due_date).getTime() < now && d.status !== "Done"
    ).length;
  const today = new Date().toDateString();
  const todayAuthors = new Set(
    updates
      .filter((u) => new Date(u.date).toDateString() === today)
      .map((u) => u.author_id)
  );
  // Mirrors the Missing EOD panel exactly: team size minus who posted today.
  const missingEod = Math.max(0, users.length - todayAuthors.size);

  const kpis: Kpi[] = [
    {
      label: "Active Projects",
      value: active,
      icon: FolderKanban,
      tone: "neutral",
    },
    {
      label: "At Risk",
      value: atRisk,
      icon: AlertTriangle,
      tone: "bad",
    },
    {
      label: "Delayed",
      value: delayed,
      icon: CalendarClock,
      tone: "warn",
    },
    {
      label: "Missing EODs",
      value: missingEod,
      icon: FileWarning,
      tone: "warn",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {kpis.map((k, i) => (
        <motion.div
          key={k.label}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: i * 0.04 }}
        >
          <GlassCard className="p-4">
            <div className="flex items-start justify-between mb-2">
              <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                {k.label}
              </span>
              <k.icon
                className={cn(
                  "h-3.5 w-3.5",
                  k.tone === "good" && "text-emerald-400",
                  k.tone === "warn" && "text-amber-400",
                  k.tone === "bad" && "text-rose-400",
                  k.tone === "neutral" && "text-zinc-500"
                )}
              />
            </div>
            <AnimatedCounter
              value={k.value}
              suffix={k.suffix}
              className="text-2xl font-semibold tracking-tight text-zinc-50"
            />
          </GlassCard>
        </motion.div>
      ))}
    </div>
  );
}
