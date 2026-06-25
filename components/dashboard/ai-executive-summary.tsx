"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Sparkles, RefreshCcw, ArrowUpRight, TrendingDown, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AI_EXECUTIVE } from "@/lib/data/ai-summaries";
import { timeAgo } from "@/lib/format";

function useTypewriter(text: string, speed = 12, startDelay = 200) {
  const [out, setOut] = React.useState("");
  React.useEffect(() => {
    setOut("");
    let i = 0;
    let mounted = true;
    const start = setTimeout(() => {
      const id = setInterval(() => {
        if (!mounted) return;
        i += 3;
        setOut(text.slice(0, i));
        if (i >= text.length) clearInterval(id);
      }, speed);
      return () => clearInterval(id);
    }, startDelay);
    return () => {
      mounted = false;
      clearTimeout(start);
    };
  }, [text, speed, startDelay]);
  return out;
}

export function AiExecutiveSummary() {
  const [refreshKey, setRefreshKey] = React.useState(0);
  const [loading, setLoading] = React.useState(false);
  const summary = AI_EXECUTIVE;
  const text = useTypewriter(summary.body, 8);

  const refresh = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setRefreshKey((k) => k + 1);
    }, 900);
  };

  return (
    <motion.div
      key={refreshKey}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative overflow-hidden rounded-2xl glass-strong p-6 shimmer-border"
    >
      <div className="absolute -top-24 right-0 h-48 w-48 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 left-1/3 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />

      <div className="relative flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/30 to-blue-500/30 border border-emerald-500/30">
            <Sparkles className="h-4 w-4 text-emerald-300" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-emerald-400/80">
                AI Executive Summary
              </span>
              <span className="text-[10px] text-zinc-600">·</span>
              <span className="text-[10px] text-zinc-500">
                Generated {timeAgo(summary.generated_at)}
              </span>
            </div>
            <div className="text-sm font-semibold text-zinc-100 mt-0.5">
              {summary.title}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="hidden md:flex items-center gap-3 text-[11px] text-zinc-500">
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Confidence{" "}
              <span className="text-zinc-200 font-medium tabular-nums">
                {summary.metrics.delivery_confidence}%
              </span>
            </span>
            <span className="flex items-center gap-1 text-rose-400">
              <TrendingDown className="h-3 w-3" />
              {summary.metrics.delta}pt
            </span>
            <span className="flex items-center gap-1">
              <AlertTriangle className="h-3 w-3 text-rose-400" />
              <span className="text-zinc-200 font-medium tabular-nums">
                {summary.metrics.at_risk}
              </span>{" "}
              at risk
            </span>
          </div>
          <Button
            variant="secondary"
            size="sm"
            onClick={refresh}
            disabled={loading}
          >
            <RefreshCcw
              className={`h-3 w-3 ${loading ? "animate-spin" : ""}`}
            />
            Refresh
          </Button>
        </div>
      </div>

      <div className="relative">
        <p className="text-sm text-zinc-300 leading-relaxed whitespace-pre-line min-h-[7.5rem]">
          {text}
          {text.length < summary.body.length && (
            <span className="ml-0.5 inline-block h-3 w-1.5 bg-emerald-400 animate-pulse align-middle" />
          )}
        </p>
        <div className="mt-4 flex items-center gap-2">
          <Button variant="ghost" size="sm" className="text-emerald-400">
            View full briefing
            <ArrowUpRight className="h-3 w-3" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
