"use client";

import { motion } from "framer-motion";
import { Activity } from "lucide-react";
import { GlassCard } from "@/components/shared/glass-card";
import { MemberAvatar } from "@/components/shared/member-avatar";
import { useStore } from "@/lib/store";
import { timeAgo } from "@/lib/format";

export function ActivityFeed() {
  const activity = useStore((s) => s.activity);
  const users = useStore((s) => s.users);

  const items = activity.slice(0, 12);

  return (
    <GlassCard className="p-6">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-sm font-semibold text-zinc-100">
            Live Activity
          </h3>
          <p className="text-[11px] text-zinc-500">
            Operational signal — real time
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-emerald-400">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60 animate-ping" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </span>
          Live
        </div>
      </div>
      <div className="space-y-2.5">
        {items.map((a, i) => {
          const user = users.find((u) => u.id === a.actor_id);
          if (!user) return null;
          return (
            <motion.div
              key={a.id}
              initial={{ opacity: 0, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: i * 0.03 }}
              className="flex items-start gap-2.5"
            >
              <MemberAvatar name={user.full_name} size="xs" />
              <div className="min-w-0 flex-1 leading-tight">
                <div className="text-xs text-zinc-300">
                  <span className="font-medium text-zinc-100">
                    {user.full_name.split(" ")[0]}
                  </span>{" "}
                  <span className="text-zinc-500">
                    {(a.payload as { verb: string }).verb}
                  </span>{" "}
                  <span className="text-zinc-200">
                    {(a.payload as { project_name: string }).project_name}
                  </span>
                </div>
                <div className="text-[10px] text-zinc-600 mt-0.5">
                  {timeAgo(a.created_at)}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </GlassCard>
  );
}
