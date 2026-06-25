import type { AISummary } from "@/lib/types";

const now = new Date();
function minsAgo(m: number) {
  return new Date(now.getTime() - m * 60 * 1000).toISOString();
}

export const AI_EXECUTIVE: AISummary = {
  id: "ai-exec-1",
  scope: "executive",
  scope_id: null,
  title: "Executive Summary — Operations this week",
  body: `Operations are running with elevated risk this week. Two of the seven active projects are flagged Red, driven primarily by external dependencies — the "Phase 3 — Mastery Scale" auth handoff (platform team capacity) and the "Athos1 Web & Mobile Platform" iOS submission (Apple bundle-ID rotation). Delivery confidence across the portfolio sits at 71% (down 6pts week-over-week).

Bright spots: "Metro SEO & Plugin Suite" is tracking ahead of plan, the "Sprint 34 Handoff — LMS Core" is at 86% with QA sign-off imminent, and the "K12 UI Design System" closed clean. EOD discipline improved 12% week-over-week.

Recommended this week: (1) escalate the Phase 3 auth handoff to leadership before Friday, (2) reallocate Bhanu's Wed/Thu capacity to unblock cohort fan-out, (3) confirm the read-replica window so the standards alignment migration ships next sprint.`,
  generated_at: minsAgo(4),
  metrics: {
    delivery_confidence: 71,
    delta: -6,
    at_risk: 2,
    on_track: 4,
    completed_this_week: 1,
  },
  severity: "warning",
};

export const AI_PROJECT: Record<string, AISummary> = {
  "p-k12-phase3": {
    id: "ai-proj-k12",
    scope: "project",
    scope_id: "p-k12-phase3",
    title: "Phase 3 — Mastery Scale",
    body: "Delivery confidence dropped 18% this week. Root cause traced to two open blockers on the auth handoff and standards alignment data quality. Recommend reallocating Bhanu's Wed/Thu capacity to unblock cohort fan-out, and surfacing the platform team dependency to leadership before Friday.",
    generated_at: minsAgo(7),
    metrics: { confidence: 58, delta: -18, blockers: 2, overdue: 1 },
    severity: "critical",
  },
  "p-magicbooks-uidesign": {
    id: "ai-proj-mb",
    scope: "project",
    scope_id: "p-magicbooks-uidesign",
    title: "MagicBooks UI Design Refresh",
    body: "Tracking 4 days behind plan due to legal copy dependency on the sample reader. 14 of 18 hi-fi screens approved — momentum is good. Suggest using placeholder copy for the Sept review and committing to a final-copy deadline of Oct 1.",
    generated_at: minsAgo(12),
    metrics: { confidence: 76, delta: -4, behind_days: 4 },
    severity: "warning",
  },
  "p-metro-seo": {
    id: "ai-proj-metro",
    scope: "project",
    scope_id: "p-metro-seo",
    title: "Metro SEO & Plugin Suite",
    body: "Ahead of plan. Plugin author workflow shipped to beta with two editors testing live. Sitemap automation deployed and stable. Low risk; consider absorbing OG image renderer cold-start mitigation into next sprint.",
    generated_at: minsAgo(18),
    metrics: { confidence: 92, delta: 4 },
    severity: "info",
  },
  "p-athos-webmobile": {
    id: "ai-proj-athos",
    scope: "project",
    scope_id: "p-athos-webmobile",
    title: "Athos1 Web & Mobile Platform",
    body: "Blocked on two fronts: iOS bundle-id rotation (24h ETA from Apple) and an in-flight schema change for assignment_state. Vimal and Bharat are coordinating with platform and Apple Developer respectively. Recommend a backup provisional bundle id to de-risk the App Store submission window.",
    generated_at: minsAgo(22),
    metrics: { confidence: 54, delta: -11, blockers: 2 },
    severity: "critical",
  },
  "p-lms-sprint-handoff": {
    id: "ai-proj-lms",
    scope: "project",
    scope_id: "p-lms-sprint-handoff",
    title: "Sprint 34 Handoff — LMS Core",
    body: "At 86% complete with regression at 312/318 passing. The 6 flaky payment cases were stabilized — root cause was env variable drift. Demo deck ready; stakeholder demo on track for Friday.",
    generated_at: minsAgo(30),
    metrics: { confidence: 88, delta: 3 },
    severity: "info",
  },
  "p-ai-research": {
    id: "ai-proj-air",
    scope: "project",
    scope_id: "p-ai-research",
    title: "Internal AI Research",
    body: "Pilot of assessment generation works end-to-end on 4 of 5 sample subjects. Math distractor quality needs prompt tuning. Cost per assessment ~$0.06 currently; expect 40% reduction with prompt caching.",
    generated_at: minsAgo(35),
    metrics: { confidence: 84 },
    severity: "info",
  },
  "p-k12-ui-design": {
    id: "ai-proj-k12ui",
    scope: "project",
    scope_id: "p-k12-ui-design",
    title: "K12 UI Design System",
    body: "Delivered. WCAG 2.1 AA achieved across the system, with two documented AAA gaps. Recommend retrospective in next ops sync to capture wins for future design system engagements.",
    generated_at: minsAgo(48),
    metrics: { confidence: 100 },
    severity: "info",
  },
};

export const AI_RISKS: AISummary[] = [
  {
    id: "ai-risk-1",
    scope: "risk",
    scope_id: "p-k12-phase3",
    title: "Auth handoff dependency could slip Phase 3 by 1 week",
    body: "Platform team has not committed to the auth handoff this sprint. Without commitment by Wednesday, Phase 3 SSO rollout slips to next sprint. Recommend exec-level escalation.",
    generated_at: minsAgo(8),
    metrics: { likelihood: 0.7, impact: "High" },
    severity: "critical",
  },
  {
    id: "ai-risk-2",
    scope: "risk",
    scope_id: "p-athos-webmobile",
    title: "iOS submission window tight",
    body: "Apple CSR rotation typically takes 24-48h. Combined with submission review SLAs, the current window leaves ~3 days of buffer. Provisional bundle ID would add resilience.",
    generated_at: minsAgo(14),
    metrics: { likelihood: 0.45, impact: "High" },
    severity: "warning",
  },
  {
    id: "ai-risk-3",
    scope: "risk",
    scope_id: null,
    title: "Workload imbalance — Bhanu at 47h this week",
    body: "Bhanu currently allocated across Phase 3 mastery worker, AI research evaluation harness, and auth handoff support. At 47h projected this week. Risk of burnout + quality regression. Recommend deferring AI research evaluation by 1 week.",
    generated_at: minsAgo(20),
    metrics: { workload_hours: 47, recommended_max: 42 },
    severity: "warning",
  },
  {
    id: "ai-risk-4",
    scope: "risk",
    scope_id: "p-magicbooks-uidesign",
    title: "Legal copy dependency",
    body: "Reader v2 design review on Monday cannot use final copy; placeholder is acceptable for stakeholder approval but blocks production push. Recommend formal commit from legal by Oct 1.",
    generated_at: minsAgo(28),
    metrics: { likelihood: 0.4, impact: "Medium" },
    severity: "warning",
  },
  {
    id: "ai-risk-5",
    scope: "risk",
    scope_id: null,
    title: "EOD compliance trending down (4 missing today)",
    body: "Today's missing EODs from Sunny, Bhanu, Bharat, Rucha. Last 7 days saw 91% compliance vs. 84% the week prior — improvement is real but today is an outlier. Likely sprint-end fatigue.",
    generated_at: minsAgo(40),
    metrics: { compliance_today: 0.5, compliance_7d: 0.91 },
    severity: "info",
  },
  {
    id: "ai-risk-6",
    scope: "risk",
    scope_id: "p-k12-phase3",
    title: "Standards alignment migration window",
    body: "Migration dry-run took 38 minutes for 1.4M rows. Production window has not been confirmed by infra. Recommend confirming read-replica window before next Friday.",
    generated_at: minsAgo(50),
    metrics: { likelihood: 0.55, impact: "Medium" },
    severity: "warning",
  },
  {
    id: "ai-risk-7",
    scope: "risk",
    scope_id: "p-metro-seo",
    title: "Plugin beta feedback latency",
    body: "Two MagicBooks editors testing the beta. No feedback yet after 48h — risk of late surprises if not actively chased.",
    generated_at: minsAgo(60),
    metrics: { likelihood: 0.3, impact: "Low" },
    severity: "info",
  },
  {
    id: "ai-risk-8",
    scope: "risk",
    scope_id: null,
    title: "Cross-project dependency: Athos depends on Metro infra",
    body: "Shared backend infra changes for Metro affect Athos1 platform schema. Coordinate releases or batch them in a single deploy window to avoid drift.",
    generated_at: minsAgo(75),
    metrics: { likelihood: 0.4, impact: "Medium" },
    severity: "warning",
  },
  {
    id: "ai-risk-9",
    scope: "risk",
    scope_id: "p-ai-research",
    title: "Assessment generation cost projection",
    body: "Current per-assessment cost is $0.06. At projected volume of 5k/day, that's $9k/month before optimization. Prompt caching can reduce by 40%; suggest setting caching as a hard requirement before pilot expansion.",
    generated_at: minsAgo(110),
    metrics: { cost_per_assessment: 0.06, monthly_projection: 9000 },
    severity: "info",
  },
  {
    id: "ai-risk-10",
    scope: "risk",
    scope_id: null,
    title: "Cycle time inching up on UI design tasks",
    body: "Average review cycle for design tasks moved from 1.4 days to 2.1 days over the last 2 weeks. Likely caused by legal/stakeholder copy dependencies. Worth a retrospective.",
    generated_at: minsAgo(140),
    metrics: { cycle_time_d: 2.1, baseline_d: 1.4 },
    severity: "info",
  },
];

export const AI_STANDUP_TODAY: AISummary = {
  id: "ai-standup-today",
  scope: "standup",
  scope_id: null,
  title: "Today's standup summary",
  body: "Six team members updated. Four active blockers carry over: auth handoff (Phase 3, Critical), standards alignment data quality (Phase 3, High), iOS bundle-id (Athos, High), and assignment_state schema (Athos, Medium). Two follow-ups outstanding from yesterday: read-replica window confirmation and legal copy commit. Today's focus skews heavily toward unblocking Phase 3.",
  generated_at: minsAgo(15),
  metrics: { active_blockers: 4, followups: 2 },
  severity: "warning",
};

export const AI_OPERATIONS: AISummary = {
  id: "ai-ops",
  scope: "operations",
  scope_id: null,
  title: "Filtered view summary",
  body: "Across the visible set: 23 updates this week, 4 active blockers, 18% of items at-risk. Top hour-consumers: Bhanu (32h), Naveen (28h), Vimal (24h). Recommend reviewing Bhanu's allocation before next sprint.",
  generated_at: minsAgo(2),
  metrics: { updates: 23, blockers: 4, at_risk_pct: 18 },
  severity: "info",
};

export function getProjectSummary(projectId: string): AISummary | null {
  return AI_PROJECT[projectId] ?? null;
}
