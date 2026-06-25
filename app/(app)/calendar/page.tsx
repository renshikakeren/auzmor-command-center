"use client";

import * as React from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
} from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { GlassCard } from "@/components/shared/glass-card";
import { HealthBadge } from "@/components/shared/health-badge";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import { fmtDate } from "@/lib/format";
import { cn } from "@/lib/utils";

function startOfMonth(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}
function endOfMonth(d: Date) {
  return new Date(d.getFullYear(), d.getMonth() + 1, 0);
}

export default function CalendarPage() {
  const projects = useStore((s) => s.projects);
  const deliverables = useStore((s) => s.deliverables);
  const [cursor, setCursor] = React.useState(new Date());
  const [selectedDay, setSelectedDay] = React.useState<Date | null>(null);

  const monthStart = startOfMonth(cursor);
  const monthEnd = endOfMonth(cursor);
  const startWeekday = monthStart.getDay();
  const daysInMonth = monthEnd.getDate();

  type DayItem = {
    type: "project" | "deliverable";
    label: string;
    health?: "green" | "amber" | "rose";
    link: string;
    id: string;
  };

  const days: Array<{ date: Date | null; items: DayItem[] }> = [];
  for (let i = 0; i < startWeekday; i++) days.push({ date: null, items: [] });
  for (let i = 1; i <= daysInMonth; i++) {
    const d = new Date(cursor.getFullYear(), cursor.getMonth(), i);
    const items: DayItem[] = [];
    projects.forEach((p) => {
      if (new Date(p.deadline).toDateString() === d.toDateString())
        items.push({
          type: "project",
          label: p.name,
          health: p.health,
          link: `/projects/${p.id}`,
          id: p.id,
        });
    });
    deliverables.forEach((dl) => {
      if (new Date(dl.due_date).toDateString() === d.toDateString())
        items.push({
          type: "deliverable",
          label: dl.title,
          link: `/projects/${dl.project_id}`,
          id: dl.id,
        });
    });
    days.push({ date: d, items });
  }

  const todayStr = new Date().toDateString();
  const selectedItems = selectedDay
    ? days.find((d) => d.date?.toDateString() === selectedDay.toDateString())
        ?.items ?? []
    : [];

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Calendar"
        title="Delivery Calendar"
        description="Project deadlines and deliverables across the month."
        action={
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="icon"
              onClick={() => {
                const d = new Date(cursor);
                d.setMonth(d.getMonth() - 1);
                setCursor(d);
              }}
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </Button>
            <div className="px-4 py-1.5 rounded-lg border border-white/[0.06] bg-white/[0.02] min-w-[160px] text-center">
              <div className="text-sm font-semibold text-zinc-100">
                {fmtDate(cursor, "MMMM yyyy")}
              </div>
            </div>
            <Button
              variant="secondary"
              size="icon"
              onClick={() => {
                const d = new Date(cursor);
                d.setMonth(d.getMonth() + 1);
                setCursor(d);
              }}
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCursor(new Date())}
            >
              Today
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4">
        <GlassCard className="p-3">
          <div className="grid grid-cols-7 mb-2">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <div
                key={d}
                className="text-[10px] uppercase tracking-wider text-zinc-500 px-2 py-1.5 text-center"
              >
                {d}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {days.map((cell, i) => {
              if (!cell.date) return <div key={i} className="aspect-square" />;
              const isToday = cell.date.toDateString() === todayStr;
              const isSelected =
                selectedDay?.toDateString() === cell.date.toDateString();
              return (
                <button
                  key={i}
                  onClick={() => setSelectedDay(cell.date!)}
                  className={cn(
                    "aspect-square rounded-lg border border-white/[0.04] p-1.5 text-left transition-colors hover:bg-white/[0.025] flex flex-col",
                    isToday && "ring-1 ring-emerald-500/40 border-emerald-500/30 bg-emerald-500/[0.04]",
                    isSelected && "bg-white/[0.04] border-white/[0.10]"
                  )}
                >
                  <div
                    className={cn(
                      "text-[10px] tabular-nums",
                      isToday ? "text-emerald-300 font-semibold" : "text-zinc-400"
                    )}
                  >
                    {cell.date.getDate()}
                  </div>
                  <div className="mt-auto space-y-0.5 overflow-hidden">
                    {cell.items.slice(0, 2).map((it) => (
                      <div
                        key={it.id}
                        className={cn(
                          "rounded text-[9px] px-1 py-0.5 truncate border",
                          it.type === "project"
                            ? "border-blue-500/20 bg-blue-500/10 text-blue-200"
                            : "border-emerald-500/20 bg-emerald-500/10 text-emerald-200"
                        )}
                      >
                        {it.label}
                      </div>
                    ))}
                    {cell.items.length > 2 && (
                      <div className="text-[9px] text-zinc-500">
                        +{cell.items.length - 2} more
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </GlassCard>

        <GlassCard className="p-4">
          <div className="flex items-center gap-2 mb-3 pb-3 border-b border-white/[0.04]">
            <CalendarIcon className="h-3.5 w-3.5 text-emerald-400" />
            <div>
              <div className="text-xs font-semibold text-zinc-100">
                {selectedDay
                  ? fmtDate(selectedDay, "EEEE, MMM d")
                  : "Select a day"}
              </div>
              <div className="text-[10px] text-zinc-500">
                {selectedItems.length} item
                {selectedItems.length === 1 ? "" : "s"}
              </div>
            </div>
          </div>
          <div className="space-y-2">
            {selectedItems.length === 0 ? (
              <div className="text-xs text-zinc-500 py-6 text-center">
                {selectedDay
                  ? "Nothing due."
                  : "Click a day to see deadlines and deliverables."}
              </div>
            ) : (
              selectedItems.map((it) => (
                <Link
                  key={it.id}
                  href={it.link}
                  className="block rounded-lg border border-white/[0.04] bg-white/[0.012] p-3 hover:bg-white/[0.025] transition-colors"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] uppercase tracking-wider text-zinc-500">
                      {it.type === "project" ? "Project" : "Deliverable"}
                    </span>
                    {it.health && (
                      <HealthBadge
                        health={it.health}
                        size="sm"
                        showLabel={false}
                      />
                    )}
                  </div>
                  <div className="text-sm text-zinc-100">{it.label}</div>
                </Link>
              ))
            )}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
