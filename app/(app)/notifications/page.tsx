"use client";

import * as React from "react";
import Link from "next/link";
import { Bell, CheckCheck } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/shared/section-header";
import { GlassCard } from "@/components/shared/glass-card";
import { Button } from "@/components/ui/button";
import { useStore, useStoreApi } from "@/lib/store";
import { timeAgo } from "@/lib/format";
import { cn } from "@/lib/utils";

const SEVERITY_ORDER = ["Critical", "High", "Medium", "Low"] as const;
type Severity = (typeof SEVERITY_ORDER)[number];

const SEVERITY_META: Record<
  Severity,
  { color: string; bg: string; border: string }
> = {
  Critical: { color: "text-rose-300", bg: "bg-rose-500", border: "border-rose-500/30" },
  High: { color: "text-amber-300", bg: "bg-amber-500", border: "border-amber-500/30" },
  Medium: { color: "text-blue-300", bg: "bg-blue-500", border: "border-blue-500/30" },
  Low: { color: "text-zinc-300", bg: "bg-zinc-500", border: "border-zinc-500/30" },
};

export default function NotificationsPage() {
  const notifications = useStore((s) => s.notifications);
  const api = useStoreApi();
  const [filter, setFilter] = React.useState<Severity | "all">("all");

  const grouped = SEVERITY_ORDER.reduce<Record<Severity, typeof notifications>>(
    (acc, sev) => {
      acc[sev] = notifications.filter((n) => n.severity === sev);
      return acc;
    },
    { Critical: [], High: [], Medium: [], Low: [] }
  );

  const filtered =
    filter === "all"
      ? notifications
      : notifications.filter((n) => n.severity === filter);

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Notifications"
        title="Operational Alerts"
        description={`${notifications.filter((n) => !n.read_at).length} unread of ${notifications.length} total.`}
        action={
          <Button
            variant="secondary"
            size="sm"
            onClick={() => api.markAllNotificationsRead()}
          >
            <CheckCheck className="h-3 w-3" /> Mark all read
          </Button>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {SEVERITY_ORDER.map((sev) => {
          const meta = SEVERITY_META[sev];
          const total = grouped[sev].length;
          const unread = grouped[sev].filter((n) => !n.read_at).length;
          return (
            <button
              key={sev}
              onClick={() => setFilter(filter === sev ? "all" : sev)}
              className={cn(
                "rounded-[var(--radius-card)] glass p-4 text-left transition-all",
                filter === sev && "ring-1 ring-emerald-500/40"
              )}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] uppercase tracking-wider text-zinc-500">
                  {sev}
                </span>
                <span className={cn("h-1.5 w-1.5 rounded-full", meta.bg)} />
              </div>
              <div className="text-2xl font-semibold text-zinc-100 tabular-nums">
                {total}
              </div>
              <div className="text-[11px] text-zinc-500 mt-0.5">
                {unread} unread
              </div>
            </button>
          );
        })}
      </div>

      <GlassCard className="overflow-hidden">
        <div className="px-4 py-3 border-b border-white/[0.04] flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-zinc-200">
            <Bell className="h-3.5 w-3.5 text-zinc-500" />
            {filter === "all" ? "All notifications" : `${filter} severity`}
          </div>
          <span className="text-[11px] text-zinc-500">
            {filtered.length} shown
          </span>
        </div>
        <div className="divide-y divide-white/[0.04]">
          {filtered.map((n, i) => {
            const meta = SEVERITY_META[n.severity as Severity];
            return (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, x: -4 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25, delay: i * 0.02 }}
              >
                <Link
                  href={n.link ?? "#"}
                  onClick={() => api.markNotificationRead(n.id)}
                  className={cn(
                    "block px-4 py-3 transition-colors hover:bg-white/[0.018]",
                    !n.read_at && "bg-white/[0.012]"
                  )}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={cn(
                        "mt-1.5 h-1.5 w-1.5 rounded-full shrink-0",
                        meta.bg
                      )}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-zinc-100">
                          {n.title}
                        </span>
                        <span
                          className={cn(
                            "text-[10px] uppercase tracking-wider",
                            meta.color
                          )}
                        >
                          {n.severity}
                        </span>
                        {!n.read_at && (
                          <span className="text-[10px] text-emerald-400 uppercase tracking-wider">
                            New
                          </span>
                        )}
                      </div>
                      <div className="text-[12px] text-zinc-400 mt-0.5">
                        {n.body}
                      </div>
                      <div className="text-[10px] text-zinc-600 mt-1">
                        {timeAgo(n.created_at)}
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </GlassCard>
    </div>
  );
}
