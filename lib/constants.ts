export const STATUSES = [
  "Not Started",
  "In Progress",
  "Review",
  "Blocked",
  "Done",
] as const;

export type Status = (typeof STATUSES)[number];

export const PRIORITIES = ["Low", "Medium", "High", "Critical"] as const;
export type Priority = (typeof PRIORITIES)[number];

export const HEALTH = ["green", "amber", "rose"] as const;
export type Health = (typeof HEALTH)[number];

export const STATUS_STYLES: Record<
  Status,
  { dot: string; text: string; bg: string; border: string }
> = {
  "Not Started": {
    dot: "bg-zinc-500",
    text: "text-zinc-300",
    bg: "bg-zinc-500/10",
    border: "border-zinc-500/20",
  },
  "In Progress": {
    dot: "bg-blue-500",
    text: "text-blue-300",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
  },
  Review: {
    dot: "bg-purple-500",
    text: "text-purple-300",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
  },
  Blocked: {
    dot: "bg-rose-500",
    text: "text-rose-300",
    bg: "bg-rose-500/10",
    border: "border-rose-500/20",
  },
  Done: {
    dot: "bg-emerald-500",
    text: "text-emerald-300",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
  },
};

export const PRIORITY_STYLES: Record<
  Priority,
  { dot: string; text: string; bg: string; border: string }
> = {
  Low: {
    dot: "bg-zinc-500",
    text: "text-zinc-300",
    bg: "bg-zinc-500/10",
    border: "border-zinc-500/20",
  },
  Medium: {
    dot: "bg-blue-400",
    text: "text-blue-300",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
  },
  High: {
    dot: "bg-amber-500",
    text: "text-amber-300",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
  },
  Critical: {
    dot: "bg-rose-500",
    text: "text-rose-200",
    bg: "bg-rose-500/15",
    border: "border-rose-500/30",
  },
};

export const HEALTH_STYLES: Record<
  Health,
  { dot: string; text: string; bg: string; border: string; label: string }
> = {
  green: {
    dot: "bg-emerald-500",
    text: "text-emerald-300",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
    label: "On Track",
  },
  amber: {
    dot: "bg-amber-500",
    text: "text-amber-300",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
    label: "Attention",
  },
  rose: {
    dot: "bg-rose-500",
    text: "text-rose-300",
    bg: "bg-rose-500/10",
    border: "border-rose-500/20",
    label: "At Risk",
  },
};
