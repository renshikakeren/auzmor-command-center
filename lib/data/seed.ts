import type {
  User,
  Client,
  Project,
  Task,
  Update,
  Blocker,
  Standup,
  StandupEntry,
  Meeting,
  Notification,
  Deliverable,
  Dependency,
  ActivityEntry,
} from "@/lib/types";

// ─── reference date: keep things relative to "today" so demo always looks fresh
const today = new Date();
function daysAgo(n: number) {
  const d = new Date(today);
  d.setDate(d.getDate() - n);
  return d.toISOString();
}
function daysFromNow(n: number) {
  const d = new Date(today);
  d.setDate(d.getDate() + n);
  return d.toISOString();
}
function atTime(iso: string, h: number, m = 0) {
  const d = new Date(iso);
  d.setHours(h, m, 0, 0);
  return d.toISOString();
}

// ─── Users
export const USERS: User[] = [
  {
    id: "u-renshika",
    email: "admin@auzmor-demo.com",
    full_name: "Admin",
    avatar_url: null,
    role: "Product Lead",
  },
  {
    id: "u-bhanu",
    email: "bhanu@auzmor-demo.com",
    full_name: "Bhanu",
    avatar_url: null,
    role: "Senior Engineer",
  },
  {
    id: "u-kalpana",
    email: "kalpana@auzmor-demo.com",
    full_name: "Kalpana",
    avatar_url: null,
    role: "UX Designer",
  },
  {
    id: "u-naveen",
    email: "naveen@auzmor-demo.com",
    full_name: "Naveen",
    avatar_url: null,
    role: "Full-Stack Engineer",
  },
  {
    id: "u-vimal",
    email: "vimal@auzmor-demo.com",
    full_name: "Vimal",
    avatar_url: null,
    role: "Mobile Engineer",
  },
  {
    id: "u-bharat",
    email: "bharat@auzmor-demo.com",
    full_name: "Bharat",
    avatar_url: null,
    role: "Backend Engineer",
  },
  {
    id: "u-rucha",
    email: "rucha@auzmor-demo.com",
    full_name: "Rucha",
    avatar_url: null,
    role: "QA Engineer",
  },
  {
    id: "u-sunny",
    email: "sunny@auzmor-demo.com",
    full_name: "Sunny",
    avatar_url: null,
    role: "DevOps",
  },
];

export const CURRENT_USER = USERS[0];

// ─── Clients
export const CLIENTS: Client[] = [
  { id: "c-auzmor-k12", name: "Auzmor K12", logo_url: null, color: "#10b981" },
  { id: "c-magicbooks", name: "MagicBooks", logo_url: null, color: "#3b82f6" },
  { id: "c-metro-madison", name: "Metro Madison", logo_url: null, color: "#a855f7" },
  { id: "c-athos1", name: "Athos1", logo_url: null, color: "#f59e0b" },
  { id: "c-auzmor-lms", name: "Auzmor LMS", logo_url: null, color: "#06b6d4" },
];

// ─── Projects
export const PROJECTS: Project[] = [
  {
    id: "p-k12-phase3",
    name: "Phase 3 — Mastery Scale",
    client_id: "c-auzmor-k12",
    description:
      "Next-generation mastery scoring engine with adaptive paths for K12 cohorts. Phase 3 unlocks teacher dashboards and granular standards alignment.",
    priority: "Critical",
    status: "In Progress",
    health: "rose",
    deadline: daysFromNow(9),
    start_date: daysAgo(60),
    requested_by: "Diana Cole, Director of Product",
    progress_pct: 62,
    tags: ["Backend", "Analytics", "Scale"],
    members: ["u-renshika", "u-bhanu", "u-bharat", "u-naveen", "u-rucha"],
  },
  {
    id: "p-magicbooks-uidesign",
    name: "MagicBooks UI Design Refresh",
    client_id: "c-magicbooks",
    description:
      "Comprehensive design refresh for reader, library, and checkout. Establishes new design language and component system across web and mobile.",
    priority: "High",
    status: "In Progress",
    health: "amber",
    deadline: daysFromNow(18),
    start_date: daysAgo(34),
    requested_by: "Anika Rao, Head of Product",
    progress_pct: 48,
    tags: ["Design", "UI", "Brand"],
    members: ["u-kalpana", "u-renshika", "u-vimal"],
  },
  {
    id: "p-metro-seo",
    name: "Metro SEO & Plugin Suite",
    client_id: "c-metro-madison",
    description:
      "Server-rendered SEO improvements plus WordPress plugin suite for content workflows.",
    priority: "Medium",
    status: "In Progress",
    health: "green",
    deadline: daysFromNow(26),
    start_date: daysAgo(22),
    requested_by: "Marcus Hill, CMO",
    progress_pct: 71,
    tags: ["SEO", "CMS", "Performance"],
    members: ["u-naveen", "u-sunny", "u-bharat"],
  },
  {
    id: "p-athos-webmobile",
    name: "Athos1 Web & Mobile Platform",
    client_id: "c-athos1",
    description:
      "Unified web + native mobile platform with shared design tokens and offline-first sync.",
    priority: "High",
    status: "Blocked",
    health: "rose",
    deadline: daysFromNow(14),
    start_date: daysAgo(48),
    requested_by: "Priya Menon, VP Engineering",
    progress_pct: 41,
    tags: ["Mobile", "Web", "Offline"],
    members: ["u-vimal", "u-naveen", "u-bharat", "u-rucha"],
  },
  {
    id: "p-lms-sprint-handoff",
    name: "Sprint 34 Handoff — LMS Core",
    client_id: "c-auzmor-lms",
    description:
      "Sprint 34 handoff documentation, regression coverage, and stakeholder demo for the LMS core team.",
    priority: "Medium",
    status: "Review",
    health: "amber",
    deadline: daysFromNow(4),
    start_date: daysAgo(11),
    requested_by: "Admin",
    progress_pct: 86,
    tags: ["Handoff", "QA", "Docs"],
    members: ["u-renshika", "u-rucha", "u-bharat"],
  },
  {
    id: "p-ai-research",
    name: "Internal AI Research",
    client_id: "c-auzmor-lms",
    description:
      "Exploratory work on AI-assisted authoring tools, content summarization, and assessment generation.",
    priority: "Low",
    status: "In Progress",
    health: "green",
    deadline: daysFromNow(45),
    start_date: daysAgo(20),
    requested_by: "Admin",
    progress_pct: 34,
    tags: ["AI", "Research", "R&D"],
    members: ["u-bhanu", "u-renshika", "u-kalpana"],
  },
  {
    id: "p-k12-ui-design",
    name: "K12 UI Design System",
    client_id: "c-auzmor-k12",
    description:
      "Foundational design system for Auzmor K12 — tokens, components, accessibility primitives.",
    priority: "Medium",
    status: "Done",
    health: "green",
    deadline: daysAgo(4),
    start_date: daysAgo(55),
    requested_by: "Diana Cole",
    progress_pct: 100,
    tags: ["Design System", "A11y"],
    members: ["u-kalpana", "u-renshika"],
  },
];

// ─── Deliverables (per project)
export const DELIVERABLES: Deliverable[] = [
  { id: "dv-1", project_id: "p-k12-phase3", title: "Mastery scoring API v2", due_date: daysFromNow(2), status: "In Progress" },
  { id: "dv-2", project_id: "p-k12-phase3", title: "Teacher dashboard analytics", due_date: daysFromNow(5), status: "In Progress" },
  { id: "dv-3", project_id: "p-k12-phase3", title: "Standards alignment migration", due_date: daysFromNow(9), status: "Pending" },
  { id: "dv-4", project_id: "p-k12-phase3", title: "Auth handoff to platform team", due_date: daysAgo(2), status: "Pending" },
  { id: "dv-5", project_id: "p-magicbooks-uidesign", title: "Reader v2 high-fidelity", due_date: daysFromNow(3), status: "In Progress" },
  { id: "dv-6", project_id: "p-magicbooks-uidesign", title: "Library tokens + theming", due_date: daysFromNow(10), status: "In Progress" },
  { id: "dv-7", project_id: "p-magicbooks-uidesign", title: "Checkout final flows", due_date: daysFromNow(18), status: "Pending" },
  { id: "dv-8", project_id: "p-metro-seo", title: "Sitemap + meta automation", due_date: daysFromNow(6), status: "Done" },
  { id: "dv-9", project_id: "p-metro-seo", title: "Plugin suite v1.0", due_date: daysFromNow(20), status: "In Progress" },
  { id: "dv-10", project_id: "p-athos-webmobile", title: "Offline sync engine", due_date: daysFromNow(7), status: "In Progress" },
  { id: "dv-11", project_id: "p-athos-webmobile", title: "iOS submission", due_date: daysFromNow(14), status: "Pending" },
  { id: "dv-12", project_id: "p-lms-sprint-handoff", title: "Regression report", due_date: daysFromNow(1), status: "In Progress" },
  { id: "dv-13", project_id: "p-lms-sprint-handoff", title: "Stakeholder demo deck", due_date: daysFromNow(3), status: "Done" },
];

export const DEPENDENCIES: Dependency[] = [
  { id: "dep-1", project_id: "p-k12-phase3", depends_on_project_id: "p-k12-ui-design", note: "Component tokens from K12 DS" },
  { id: "dep-2", project_id: "p-athos-webmobile", depends_on_project_id: "p-metro-seo", note: "Shared backend infra" },
  { id: "dep-3", project_id: "p-lms-sprint-handoff", depends_on_project_id: "p-ai-research", note: "Authoring helpers exploratory" },
];

// ─── Tasks  (5–10 per project)
const taskTitles: Record<string, string[]> = {
  "p-k12-phase3": [
    "Implement mastery score recalculation worker",
    "Optimize standards lookup index (>200ms p95)",
    "Build teacher dashboard charts",
    "Migration: backfill mastery_v1 → v2",
    "Auth handoff doc + integration spec",
    "RLS policy review for student data",
    "Caching layer for cohort queries",
    "QA pass: edge-case grading",
  ],
  "p-magicbooks-uidesign": [
    "Reader v2 — hi-fi screens",
    "Library shelf interactions",
    "Checkout flow polish",
    "Design tokens export to code",
    "Annotated handoff in Figma",
    "Accessibility audit",
  ],
  "p-metro-seo": [
    "Server-render canonical URLs",
    "Sitemap automation cron",
    "Plugin suite — author workflow",
    "Plugin suite — analytics widget",
    "OG image generator service",
  ],
  "p-athos-webmobile": [
    "Offline sync — conflict resolution",
    "Mobile push notifications",
    "iOS App Store submission prep",
    "Web — shared design tokens import",
    "Backend: shared schema migration",
    "QA: device matrix sweep",
  ],
  "p-lms-sprint-handoff": [
    "Regression coverage report",
    "Stakeholder demo recording",
    "Sprint retro write-up",
    "QA sign-off checklist",
  ],
  "p-ai-research": [
    "Prompt evaluation harness",
    "Assessment generation pilot",
    "Content summarization spike",
    "Cost projection memo",
  ],
  "p-k12-ui-design": [
    "Final token export",
    "A11y compliance writeup",
  ],
};

const taskStatusCycle: ("Done" | "In Progress" | "Review" | "Blocked" | "Not Started")[] = [
  "In Progress", "Done", "Review", "In Progress", "Not Started", "Blocked", "Done", "In Progress",
];
const taskPriorityCycle: ("High" | "Medium" | "Critical" | "Low")[] = [
  "High", "Medium", "Critical", "Medium", "Low", "High",
];

export const TASKS: Task[] = (() => {
  const all: Task[] = [];
  let idx = 0;
  for (const project of PROJECTS) {
    const titles = taskTitles[project.id] ?? [];
    titles.forEach((title, i) => {
      const assignee = project.members[i % project.members.length];
      all.push({
        id: `t-${project.id}-${i}`,
        project_id: project.id,
        title,
        description: `${title} — Owner ${assignee}.`,
        assignee_id: assignee,
        status: project.status === "Done" ? "Done" : taskStatusCycle[idx % taskStatusCycle.length],
        priority: taskPriorityCycle[(idx + i) % taskPriorityCycle.length],
        due_date: daysFromNow(i * 2 - 1),
        hours_estimate: 4 + (i % 4) * 2,
        hours_logged: Math.max(0, 4 + (i % 4) * 2 - (i % 3)),
      });
      idx++;
    });
  }
  return all;
})();

// ─── Updates (EOD) — last 14 days, mixed authors
const updateTemplates = [
  {
    body: "Wrapped up the mastery score recalc worker. Hit 96% test coverage, p95 down to 142ms after the cache layer. Tomorrow I'll start the cohort fan-out.",
    next: "Cohort fan-out worker + smoke test on staging.",
    blockers: "",
    hours: 6.5,
  },
  {
    body: "Reader v2 hi-fi: 14 of 18 screens approved by Anika. Two open threads on annotation gestures.",
    next: "Resolve annotation gesture comments + spec mobile transitions.",
    blockers: "Waiting on legal copy for sample reader.",
    hours: 7,
  },
  {
    body: "Plugin author workflow shipped to beta. Two MagicBooks editors testing this evening.",
    next: "Triage beta feedback + start analytics widget.",
    blockers: "",
    hours: 5.5,
  },
  {
    body: "iOS submission prep — TestFlight build green. Hit a code signing issue with new bundle id, working with Sunny.",
    next: "Resolve provisioning profile, push next TestFlight build.",
    blockers: "Apple Developer team needs CSR rotation; ETA 24h.",
    hours: 6,
  },
  {
    body: "Regression report: 312 of 318 cases passing. 6 flaky around payment edges, isolating env variable cause.",
    next: "Stabilize flaky payment cases + hand off to LMS team.",
    blockers: "",
    hours: 4,
  },
  {
    body: "Spike: assessment generation pilot. First end-to-end works on 4 of 5 sample subjects. Math edge cases produce odd distractors.",
    next: "Tune prompt for math distractors + measure cost per assessment.",
    blockers: "",
    hours: 3.5,
  },
  {
    body: "Offline sync conflict resolution — strategy doc reviewed by Bhanu, going with last-write-wins + per-field merge.",
    next: "Implement merge for assignment_state field.",
    blockers: "Schema for assignment_state still being finalized by backend.",
    hours: 5,
  },
  {
    body: "Teacher dashboard charts: 5 of 7 implemented. Tooltip alignment off on stacked bars in Safari.",
    next: "Fix Safari tooltip, implement remaining 2 charts.",
    blockers: "",
    hours: 6,
  },
  {
    body: "A11y compliance writeup published. WCAG 2.1 AA achieved on K12 DS, two known AAA gaps documented.",
    next: "Hand-off doc to client stakeholders.",
    blockers: "",
    hours: 3,
  },
  {
    body: "Standards alignment migration — dry run on staging took 38m for 1.4M rows. Acceptable but want to chunk it.",
    next: "Add chunking + resume capability before production run.",
    blockers: "Need prod read-replica window from Sunny.",
    hours: 7,
  },
  {
    body: "Checkout final flows reviewed with Anika. 3 minor copy changes, 1 layout tweak. All actionable.",
    next: "Apply changes + final hi-fi handoff Monday.",
    blockers: "",
    hours: 4.5,
  },
  {
    body: "Cohort caching layer: deployed to staging. Hit-rate 89% over 6 hours of synthetic traffic. Memory steady.",
    next: "Production rollout with feature flag.",
    blockers: "",
    hours: 5,
  },
];

export const UPDATES: Update[] = (() => {
  const out: Update[] = [];
  let i = 0;
  for (let d = 0; d < 14; d++) {
    const date = daysAgo(d);
    const isWeekend = new Date(date).getDay() % 6 === 0;
    if (isWeekend && d !== 0) continue;
    const updatesPerDay = 4 + (d % 4);
    for (let k = 0; k < updatesPerDay; k++) {
      const project = PROJECTS[(d + k) % PROJECTS.length];
      if (project.status === "Done" && d > 5) continue;
      const author = project.members[(d + k) % project.members.length];
      const tpl = updateTemplates[i % updateTemplates.length];
      const task = TASKS.find((t) => t.project_id === project.id && t.assignee_id === author);
      out.push({
        id: `u-${d}-${k}`,
        project_id: project.id,
        task_id: task?.id ?? null,
        author_id: author,
        type: "eod",
        date,
        body: tpl.body,
        hours: tpl.hours,
        next_steps: tpl.next,
        blockers_text: tpl.blockers,
        status: task?.status ?? "In Progress",
        priority: task?.priority ?? "Medium",
        requested_by: project.requested_by.split(",")[0],
      });
      i++;
    }
  }
  return out;
})();

// ─── Blockers
export const BLOCKERS: Blocker[] = [
  {
    id: "b-1",
    project_id: "p-k12-phase3",
    task_id: null,
    reporter_id: "u-bharat",
    severity: "Critical",
    title: "Auth handoff stalled — platform team capacity",
    description:
      "Platform team unable to take auth integration this sprint. Blocks Phase 3 single-sign-on rollout. Need exec alignment to reallocate or extend deadline.",
    status: "open",
    opened_at: daysAgo(3),
    resolved_at: null,
  },
  {
    id: "b-2",
    project_id: "p-k12-phase3",
    task_id: null,
    reporter_id: "u-naveen",
    severity: "High",
    title: "Standards alignment data quality",
    description:
      "Source data from K12 has 4% missing standard codes across 2018-2020 cohorts. Migration cannot complete cleanly without a fallback strategy.",
    status: "open",
    opened_at: daysAgo(5),
    resolved_at: null,
  },
  {
    id: "b-3",
    project_id: "p-athos-webmobile",
    task_id: null,
    reporter_id: "u-vimal",
    severity: "High",
    title: "iOS code signing — bundle ID conflict",
    description:
      "New bundle identifier conflicts with legacy Athos app. Awaiting Apple developer team for CSR rotation (~24h).",
    status: "open",
    opened_at: daysAgo(1),
    resolved_at: null,
  },
  {
    id: "b-4",
    project_id: "p-athos-webmobile",
    task_id: null,
    reporter_id: "u-bharat",
    severity: "Medium",
    title: "Assignment state schema still in flux",
    description:
      "Backend schema for assignment_state being revised twice this week. Blocks offline merge logic implementation.",
    status: "open",
    opened_at: daysAgo(2),
    resolved_at: null,
  },
  {
    id: "b-5",
    project_id: "p-magicbooks-uidesign",
    task_id: null,
    reporter_id: "u-kalpana",
    severity: "Medium",
    title: "Legal copy for sample reader",
    description:
      "Awaiting legal-approved sample text for the reader v2 hi-fi. Working with placeholder.",
    status: "mitigated",
    opened_at: daysAgo(6),
    resolved_at: null,
  },
  {
    id: "b-6",
    project_id: "p-metro-seo",
    task_id: null,
    reporter_id: "u-naveen",
    severity: "Low",
    title: "OG image renderer cold-start",
    description:
      "Cold-start latency on the OG image lambda hits ~3.5s. Acceptable for now; revisit with provisioned concurrency.",
    status: "mitigated",
    opened_at: daysAgo(8),
    resolved_at: null,
  },
  {
    id: "b-7",
    project_id: "p-lms-sprint-handoff",
    task_id: null,
    reporter_id: "u-rucha",
    severity: "Medium",
    title: "Payment regression — flaky env",
    description:
      "Six payment regression cases intermittently fail due to env variable drift on shared staging.",
    status: "resolved",
    opened_at: daysAgo(7),
    resolved_at: daysAgo(2),
  },
  {
    id: "b-8",
    project_id: "p-k12-phase3",
    task_id: null,
    reporter_id: "u-bhanu",
    severity: "High",
    title: "Cache eviction under load",
    description:
      "Cohort cache evicting too aggressively under burst load. Adjusted TTL fixed it, monitoring for 48h.",
    status: "resolved",
    opened_at: daysAgo(10),
    resolved_at: daysAgo(4),
  },
  {
    id: "b-9",
    project_id: "p-ai-research",
    task_id: null,
    reporter_id: "u-bhanu",
    severity: "Low",
    title: "OpenAI rate limits on evaluation harness",
    description:
      "Hit rate limits during prompt eval. Throttled in code, switched to a higher tier.",
    status: "resolved",
    opened_at: daysAgo(9),
    resolved_at: daysAgo(6),
  },
];

// ─── Standups (last 2 weeks of weekdays)
export const STANDUPS: Standup[] = (() => {
  const out: Standup[] = [];
  for (let d = 0; d < 14; d++) {
    const date = daysAgo(d);
    if (new Date(date).getDay() % 6 === 0) continue;
    out.push({
      id: `s-${d}`,
      date,
      project_id: null,
      summary: "",
      decisions: [
        d === 0
          ? "Approved reallocating Bhanu 2 days/week to Phase 3 auth handoff."
          : d === 1
            ? "Will request 1-week deadline extension on K12 Phase 3."
            : "Sprint 34 demo on Thursday, recording shared with stakeholders.",
      ],
      follow_ups: [
        "Admin to align with Diana on Phase 3 deadline.",
        "Sunny to confirm prod read-replica window for migration.",
      ],
      action_items: [
        { text: "Schedule auth handoff sync", owner: "u-renshika" },
        { text: "Resolve iOS bundle id with Apple", owner: "u-vimal" },
        { text: "Run a11y audit on Reader v2", owner: "u-kalpana" },
      ],
    });
  }
  return out;
})();

const standupEntryBodies: Record<string, { y: string; t: string; b: string }> = {
  "u-renshika": {
    y: "Drove Phase 3 risk review; aligned with Diana on top three blockers.",
    t: "Finalize Reader v2 design review with Anika + write deadline-extension memo for Phase 3.",
    b: "",
  },
  "u-bhanu": {
    y: "Shipped mastery recalc worker to staging. Cache tuning landed.",
    t: "Cohort fan-out worker + assist Bharat on auth handoff design.",
    b: "Awaiting platform team commit for auth integration.",
  },
  "u-kalpana": {
    y: "Reader v2 — 14/18 hi-fi approved. K12 a11y writeup finalized.",
    t: "Resolve annotation gesture comments + mobile transition spec.",
    b: "Legal copy still pending for sample reader.",
  },
  "u-naveen": {
    y: "Standards alignment dry-run complete. Reviewed plugin author flow with Marcus.",
    t: "Add migration chunking + start analytics widget.",
    b: "Need prod read-replica window.",
  },
  "u-vimal": {
    y: "TestFlight build green. Started on app store metadata.",
    t: "Resolve bundle id, push next TestFlight, kick off review submission.",
    b: "Apple CSR rotation ETA 24h.",
  },
  "u-bharat": {
    y: "Reviewed offline merge strategy. Drafted RLS audit notes.",
    t: "Implement assignment_state merge once schema stabilizes.",
    b: "Assignment_state schema in flux.",
  },
  "u-rucha": {
    y: "312/318 regression cases passing. Stabilized payment env drift.",
    t: "Final QA sweep + sign-off checklist for sprint handoff.",
    b: "",
  },
  "u-sunny": {
    y: "Cleared CI flakiness from infra runner. Prepped read-replica window.",
    t: "Confirm replica window with K12 ops + monitoring on Reader v2 staging.",
    b: "",
  },
};

export const STANDUP_ENTRIES: StandupEntry[] = (() => {
  const out: StandupEntry[] = [];
  STANDUPS.forEach((s, si) => {
    const dayMembers = USERS.slice(0, 6 - (si % 2));
    dayMembers.forEach((m, mi) => {
      const body = standupEntryBodies[m.id] ?? {
        y: "Pushed forward on assigned tasks.",
        t: "Continue execution on sprint priorities.",
        b: "",
      };
      out.push({
        id: `se-${si}-${mi}`,
        standup_id: s.id,
        user_id: m.id,
        yesterday: body.y,
        today: body.t,
        blockers: body.b,
      });
    });
  });
  return out;
})();

// ─── Meetings
export const MEETINGS: Meeting[] = [
  {
    id: "m-1",
    project_id: "p-k12-phase3",
    title: "Phase 3 risk review with leadership",
    scheduled_at: atTime(daysAgo(1), 14, 30),
    notes:
      "Reviewed top 3 risks. Diana aligned on auth handoff escalation. Agreed to draft a one-week extension proposal.",
    decisions: [
      "Escalate auth handoff to platform team's manager.",
      "Draft 1-week extension memo for Phase 3.",
    ],
  },
  {
    id: "m-2",
    project_id: "p-magicbooks-uidesign",
    title: "Reader v2 design walkthrough",
    scheduled_at: atTime(daysAgo(2), 10, 0),
    notes:
      "Anika approved 14/18 hi-fi screens. Annotation gestures need iteration; legal copy still outstanding.",
    decisions: ["Use placeholder copy in Sept review; final by Oct 1."],
  },
  {
    id: "m-3",
    project_id: "p-athos-webmobile",
    title: "iOS submission readiness",
    scheduled_at: atTime(daysAgo(0), 15, 0),
    notes:
      "Bundle id conflict identified. Vimal coordinating with Apple. Backup plan: provisional bundle id.",
    decisions: ["Push next TestFlight build by tomorrow."],
  },
];

// ─── Notifications
export const NOTIFICATIONS: Notification[] = [
  {
    id: "n-1",
    user_id: CURRENT_USER.id,
    type: "high_risk",
    title: "Phase 3 — Mastery Scale moved to Red",
    body: "Delivery confidence dropped 18% this week due to two open blockers on auth handoff.",
    severity: "Critical",
    link: "/projects/p-k12-phase3",
    read_at: null,
    created_at: daysAgo(0),
  },
  {
    id: "n-2",
    user_id: CURRENT_USER.id,
    type: "blocker_opened",
    title: "New blocker — iOS bundle id conflict",
    body: "Vimal opened a High blocker on Athos1 Web & Mobile.",
    severity: "High",
    link: "/projects/p-athos-webmobile",
    read_at: null,
    created_at: daysAgo(1),
  },
  {
    id: "n-3",
    user_id: CURRENT_USER.id,
    type: "missing_eod",
    title: "4 EOD updates missing",
    body: "EOD updates missing today from Sunny, Bhanu, Bharat, and Rucha.",
    severity: "Medium",
    link: "/operations",
    read_at: null,
    created_at: daysAgo(0),
  },
  {
    id: "n-4",
    user_id: CURRENT_USER.id,
    type: "deadline_soon",
    title: "Sprint 34 handoff demo in 4 days",
    body: "Regression report and stakeholder demo deck due Friday.",
    severity: "High",
    link: "/projects/p-lms-sprint-handoff",
    read_at: null,
    created_at: daysAgo(0),
  },
  {
    id: "n-5",
    user_id: CURRENT_USER.id,
    type: "ai_insight",
    title: "AI: Bhanu's workload exceeded capacity",
    body: "Bhanu currently allocated 47h this week across Phase 3 and AI research.",
    severity: "Medium",
    link: "/ai-insights",
    read_at: null,
    created_at: daysAgo(0),
  },
  {
    id: "n-6",
    user_id: CURRENT_USER.id,
    type: "delayed",
    title: "Auth handoff deliverable overdue by 2 days",
    body: "Phase 3 — Mastery Scale.",
    severity: "Critical",
    link: "/projects/p-k12-phase3",
    read_at: daysAgo(0),
    created_at: daysAgo(1),
  },
  {
    id: "n-7",
    user_id: CURRENT_USER.id,
    type: "ai_insight",
    title: "AI: Operations summary ready",
    body: "Week-over-week EOD completion improved by 12%.",
    severity: "Low",
    link: "/ai-insights",
    read_at: daysAgo(1),
    created_at: daysAgo(1),
  },
  {
    id: "n-8",
    user_id: CURRENT_USER.id,
    type: "deadline_soon",
    title: "Mastery scoring API v2 due in 2 days",
    body: "Phase 3 — Mastery Scale.",
    severity: "High",
    link: "/projects/p-k12-phase3",
    read_at: daysAgo(2),
    created_at: daysAgo(2),
  },
  {
    id: "n-9",
    user_id: CURRENT_USER.id,
    type: "blocker_opened",
    title: "Standards alignment data quality",
    body: "Naveen reported missing standard codes for 2018-2020 cohorts.",
    severity: "High",
    link: "/projects/p-k12-phase3",
    read_at: daysAgo(4),
    created_at: daysAgo(5),
  },
];

// ─── Activity log (live feed)
const activityVerbs: Record<string, string> = {
  update_created: "posted an EOD update on",
  blocker_opened: "opened a blocker on",
  blocker_resolved: "resolved a blocker on",
  task_completed: "completed a task in",
  status_changed: "changed status on",
  meeting_scheduled: "scheduled a meeting for",
  decision_recorded: "recorded a decision for",
  project_health_changed: "flagged health change on",
};

export const ACTIVITY: ActivityEntry[] = (() => {
  const out: ActivityEntry[] = [];
  const keys = Object.keys(activityVerbs);
  let i = 0;
  for (let h = 0; h < 80; h++) {
    const user = USERS[h % USERS.length];
    const project = PROJECTS[h % PROJECTS.length];
    const action = keys[h % keys.length];
    const minutesAgo = h * 17 + 4;
    const createdAt = new Date(Date.now() - minutesAgo * 60 * 1000).toISOString();
    out.push({
      id: `act-${h}`,
      actor_id: user.id,
      entity_type: action.startsWith("blocker")
        ? "blocker"
        : action.startsWith("task")
          ? "task"
          : action.startsWith("update")
            ? "update"
            : action.startsWith("meeting")
              ? "project"
              : "project",
      entity_id: project.id,
      action,
      payload: { project_name: project.name, verb: activityVerbs[action] },
      created_at: createdAt,
    });
    i++;
  }
  return out;
})();
