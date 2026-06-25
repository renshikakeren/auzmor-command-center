import type { Project, Task, Blocker, Update } from "@/lib/types";
import { type Health } from "@/lib/constants";

export function computeHealth(
  project: Project,
  tasks: Task[],
  updates: Update[],
  blockers: Blocker[]
): { score: number; status: Health; reasons: string[] } {
  const reasons: string[] = [];
  let score = 100;

  const now = Date.now();
  const overdueTasks = tasks.filter(
    (t) =>
      t.project_id === project.id &&
      t.status !== "Done" &&
      new Date(t.due_date).getTime() < now
  );
  const openBlockers = blockers.filter(
    (b) => b.project_id === project.id && b.status === "open"
  );
  const criticalBlockers = openBlockers.filter(
    (b) => b.severity === "Critical"
  );

  const last3DaysUpdates = updates.filter((u) => {
    if (u.project_id !== project.id) return false;
    const age = (now - new Date(u.date).getTime()) / (1000 * 60 * 60 * 24);
    return age <= 3;
  });

  if (overdueTasks.length > 0) {
    score -= 14 * overdueTasks.length;
    reasons.push(`${overdueTasks.length} overdue task${overdueTasks.length > 1 ? "s" : ""}`);
  }
  if (criticalBlockers.length > 0) {
    score -= 28 * criticalBlockers.length;
    reasons.push(`${criticalBlockers.length} critical blocker${criticalBlockers.length > 1 ? "s" : ""}`);
  } else if (openBlockers.length > 0) {
    score -= 12 * openBlockers.length;
    reasons.push(`${openBlockers.length} open blocker${openBlockers.length > 1 ? "s" : ""}`);
  }
  if (last3DaysUpdates.length < 2) {
    score -= 8;
    reasons.push("Sparse EOD activity (last 3 days)");
  }
  if (project.progress_pct < 30 && Date.now() > new Date(project.start_date).getTime() + 30 * 86400000) {
    score -= 10;
    reasons.push("Progress lagging expected curve");
  }

  score = Math.max(0, Math.min(100, score));
  const status: Health = score >= 75 ? "green" : score >= 50 ? "amber" : "rose";
  return { score, status, reasons };
}

export function deliveryConfidence(projects: Project[]): number {
  if (projects.length === 0) return 0;
  const weights: Record<Health, number> = { green: 1, amber: 0.6, rose: 0.25 };
  const total = projects.reduce((sum, p) => sum + weights[p.health], 0);
  return Math.round((total / projects.length) * 100);
}
