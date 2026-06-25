import { formatDistanceToNowStrict, format, differenceInDays } from "date-fns";

export function timeAgo(date: Date | string) {
  const d = typeof date === "string" ? new Date(date) : date;
  return formatDistanceToNowStrict(d, { addSuffix: true });
}

export function fmtDate(date: Date | string, pattern = "MMM d, yyyy") {
  const d = typeof date === "string" ? new Date(date) : date;
  return format(d, pattern);
}

export function fmtShort(date: Date | string) {
  return fmtDate(date, "MMM d");
}

export function daysUntil(date: Date | string) {
  const d = typeof date === "string" ? new Date(date) : date;
  return differenceInDays(d, new Date());
}

export function deadlineLabel(date: Date | string) {
  const days = daysUntil(date);
  if (days < 0) return `${Math.abs(days)}d overdue`;
  if (days === 0) return "Due today";
  if (days === 1) return "Due tomorrow";
  if (days < 7) return `Due in ${days}d`;
  if (days < 30) return `Due in ${Math.round(days / 7)}w`;
  return fmtShort(date);
}

export function hoursLabel(h: number) {
  if (h === 0) return "0h";
  if (h < 1) return `${Math.round(h * 60)}m`;
  if (Number.isInteger(h)) return `${h}h`;
  return `${h.toFixed(1)}h`;
}

export function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function pct(value: number, total: number) {
  if (total === 0) return 0;
  return Math.round((value / total) * 100);
}
