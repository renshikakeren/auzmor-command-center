"use client";

import * as React from "react";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ListChecks,
  AlertOctagon,
  CheckCircle2,
  Target,
} from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { GlassCard } from "@/components/shared/glass-card";
import { MemberAvatar } from "@/components/shared/member-avatar";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import { fmtDate, timeAgo } from "@/lib/format";
import { AI_STANDUP_TODAY } from "@/lib/data/ai-summaries";

export default function StandupsPage() {
  const standups = useStore((s) => s.standups);
  const entries = useStore((s) => s.standup_entries);
  const users = useStore((s) => s.users);
  const projects = useStore((s) => s.projects);

  const sorted = [...standups].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  const [idx, setIdx] = React.useState(0);
  const current = sorted[idx];
  const currentEntries = entries.filter((e) => e.standup_id === current?.id);

  if (!current) {
    return (
      <div className="text-sm text-zinc-500">No standups yet.</div>
    );
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Standups"
        title="Daily Standup"
        description="Smart standup management with AI-generated summaries, decisions, and follow-ups."
      />

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="icon"
            onClick={() => setIdx((i) => Math.min(sorted.length - 1, i + 1))}
            disabled={idx === sorted.length - 1}
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </Button>
          <div className="px-4 py-1.5 rounded-lg border border-white/[0.06] bg-white/[0.02]">
            <div className="text-[10px] uppercase tracking-wider text-zinc-500">
              {idx === 0 ? "Today" : `${idx} day${idx > 1 ? "s" : ""} ago`}
            </div>
            <div className="text-sm font-semibold text-zinc-100">
              {fmtDate(current.date, "EEE, MMM d")}
            </div>
          </div>
          <Button
            variant="secondary"
            size="icon"
            onClick={() => setIdx((i) => Math.max(0, i - 1))}
            disabled={idx === 0}
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </Button>
        </div>
        <div className="text-[11px] text-zinc-500">
          {currentEntries.length} participant
          {currentEntries.length === 1 ? "" : "s"}
        </div>
      </div>

      {/* AI summary */}
      {idx === 0 && (
        <GlassCard className="p-6 shimmer-border">
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500/30 to-blue-500/30 border border-emerald-500/30">
              <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-medium uppercase tracking-wider text-emerald-400/80">
                  AI Standup Summary
                </span>
                <span className="text-[10px] text-zinc-600">·</span>
                <span className="text-[10px] text-zinc-500">
                  Generated {timeAgo(AI_STANDUP_TODAY.generated_at)}
                </span>
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed">
                {AI_STANDUP_TODAY.body}
              </p>
            </div>
          </div>
        </GlassCard>
      )}

      {/* Three-column board */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {[
          {
            title: "Yesterday's Wins",
            field: "yesterday" as const,
            icon: CheckCircle2,
            tone: "emerald",
          },
          {
            title: "Today's Focus",
            field: "today" as const,
            icon: Target,
            tone: "blue",
          },
          {
            title: "Blockers",
            field: "blockers" as const,
            icon: AlertOctagon,
            tone: "rose",
          },
        ].map((col) => (
          <GlassCard key={col.title} className="p-4">
            <div className="flex items-center gap-2 mb-3 pb-3 border-b border-white/[0.04]">
              <col.icon
                className={`h-3.5 w-3.5 ${col.tone === "emerald" ? "text-emerald-400" : col.tone === "blue" ? "text-blue-400" : "text-rose-400"}`}
              />
              <span className="text-xs font-semibold text-zinc-100">
                {col.title}
              </span>
              <span className="ml-auto text-[10px] text-zinc-500 tabular-nums">
                {
                  currentEntries.filter((e) => e[col.field]).length
                }
              </span>
            </div>
            <div className="space-y-2.5">
              {currentEntries.map((e) => {
                const user = users.find((u) => u.id === e.user_id);
                if (!user) return null;
                const content = e[col.field];
                if (!content && col.field === "blockers") return null;
                return (
                  <div
                    key={`${e.id}-${col.field}`}
                    className="rounded-lg border border-white/[0.04] bg-white/[0.012] p-3"
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <MemberAvatar name={user.full_name} size="xs" />
                      <span className="text-xs font-medium text-zinc-200">
                        {user.full_name.split(" ")[0]}
                      </span>
                      <span className="text-[10px] text-zinc-600 ml-auto">
                        {user.role}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-300 leading-relaxed">
                      {content || (
                        <span className="text-zinc-600 italic">No update</span>
                      )}
                    </p>
                  </div>
                );
              })}
              {col.field === "blockers" &&
                currentEntries.every((e) => !e.blockers) && (
                  <div className="py-6 text-center text-[11px] text-emerald-400">
                    No blockers raised today.
                  </div>
                )}
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Decisions, Follow-ups, Action items */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <GlassCard className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <ListChecks className="h-3.5 w-3.5 text-emerald-400" />
            <span className="text-xs font-semibold text-zinc-100">
              Decisions
            </span>
          </div>
          <ul className="space-y-2">
            {current.decisions.map((d, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-xs text-zinc-300"
              >
                <span className="mt-1 h-1 w-1 rounded-full bg-emerald-400 shrink-0" />
                {d}
              </li>
            ))}
          </ul>
        </GlassCard>
        <GlassCard className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <ChevronRight className="h-3.5 w-3.5 text-blue-400" />
            <span className="text-xs font-semibold text-zinc-100">
              Follow-ups
            </span>
          </div>
          <ul className="space-y-2">
            {current.follow_ups.map((d, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-xs text-zinc-300"
              >
                <span className="mt-1 h-1 w-1 rounded-full bg-blue-400 shrink-0" />
                {d}
              </li>
            ))}
          </ul>
        </GlassCard>
        <GlassCard className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <Target className="h-3.5 w-3.5 text-amber-400" />
            <span className="text-xs font-semibold text-zinc-100">
              Action Items
            </span>
          </div>
          <ul className="space-y-2">
            {current.action_items.map((a, i) => {
              const owner = users.find((u) => u.id === a.owner);
              return (
                <li
                  key={i}
                  className="flex items-start gap-2 text-xs text-zinc-300"
                >
                  <MemberAvatar
                    name={owner?.full_name ?? ""}
                    size="xs"
                    className="mt-0.5"
                  />
                  <span className="flex-1">{a.text}</span>
                </li>
              );
            })}
          </ul>
        </GlassCard>
      </div>
    </div>
  );
}
