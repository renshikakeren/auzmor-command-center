# Renzy Ops — Project Operations Command Center

A premium AI-powered operations command center for project visibility, delivery tracking, blocker management, and executive reporting. Built to replace operational tracking sheets.

**Stack:** Next.js 15 (App Router) · TypeScript · Tailwind 3 · ShadCN UI · Framer Motion · Recharts · Supabase · `@dnd-kit` · Sonner.

---

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The login screen accepts any credentials and lands you on the executive dashboard.

The app ships with a fully seeded dataset (8 team members, 5 clients, 7 projects, ~50 tasks, ~120 EOD updates, 9 blockers, 14 standups, 30 AI summaries, 80 activity entries) loaded into a client-side store backed by `localStorage`. **No Supabase configuration is required to run the demo.**

---

## Modules

| Route | Purpose |
|---|---|
| `/dashboard` | Executive command center — KPIs, AI summary, projects at risk, delivery confidence, workload, health distribution, EOD trend, activity feed, missing updates |
| `/projects` | Portfolio list (grid + table view), filters, sorting, new-project dialog |
| `/projects/[id]` | Project detail with Overview, Updates timeline, Blockers, Tasks, Meetings |
| `/operations` | EOD reporting — the spreadsheet replacement with AI summary strip, multi-axis filters, dense sortable table, new-update drawer |
| `/standups` | Daily standup board (Yesterday / Today / Blockers), AI summary, decisions, follow-ups, action items |
| `/analytics` | Six-chart analytics dashboard: productivity, completion trend, EOD rate, risk trend, sprint performance, timeline adherence |
| `/ai-insights` | AI insight feed — risk, workload, delivery, blockers, operational categories |
| `/notifications` | Severity-categorized notification center |
| `/kanban` | Drag-and-drop kanban board across the five statuses |
| `/timeline` | Project gantt with health-coded bars and dependency arrows |
| `/calendar` | Month grid with deadline and deliverable pills |
| `/settings` | Profile, theme, notifications, API & integrations, demo data reset |

---

## Architecture

- **Data layer:** [`lib/store.ts`](lib/store.ts) is a small reactive store hydrated from [`lib/data/seed.ts`](lib/data/seed.ts) on mount. Mutations (new EOD updates, task status changes, new projects, notification reads) persist to `localStorage`. The Supabase clients in [`lib/supabase/`](lib/supabase/) and the SQL migration in [`supabase/migrations/`](supabase/migrations/) exist for production use; the demo store keeps the app working with zero env configuration.
- **AI surfaces:** [`lib/data/ai-summaries.ts`](lib/data/ai-summaries.ts) contains hand-crafted, realistic AI summaries for executive, project, standup, operations, and risk scopes. The [`/api/ai/summary`](app/api/ai/summary/route.ts) route wraps these with a simulated 600–1200ms latency. No OpenAI key needed.
- **Design system:** Dark by default with glassmorphism, emerald + electric blue accents, Framer Motion transitions. Tokens live in [`app/globals.css`](app/globals.css). Reusable primitives in [`components/shared/`](components/shared/).

---

## Optional — connect a real Supabase project

1. Create a new Supabase project at [supabase.com](https://supabase.com).
2. Copy `.env.local.example` → `.env.local` and fill in:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://<your-project>.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon key>
   SUPABASE_SERVICE_ROLE_KEY=<service role key>   # required for /api/seed
   ```
3. In the Supabase SQL editor, paste and run [`supabase/migrations/0001_initial.sql`](supabase/migrations/0001_initial.sql). The schema uses text PKs (matching the seed data IDs), with indexes and a blocker→notifications trigger.
4. From the app: Settings → Data → **Seed Supabase**. Or `curl -X POST http://localhost:3000/api/seed`.
5. The Supabase auth middleware is wired ([`middleware.ts`](middleware.ts)) and the client + server clients are ready to swap into the store.

---

## Project structure

```
app/
  (auth)/login/        # branded split-screen login
  (app)/               # sidebar + topbar shell, all 10 modules
  api/                 # ai summary + seed routes
  layout.tsx           # fonts, theme, store provider, toaster
  globals.css          # tokens, glass, grid, shimmer
components/
  ui/                  # shadcn primitives (button, card, dialog, …)
  layout/              # sidebar, topbar, command palette
  shared/              # GlassCard, HealthBadge, pills, avatars, motion
  dashboard/           # KPI row, charts, activity feed, AI summary
  projects/            # project cards, filters, new-project dialog
  operations/          # EOD form drawer
lib/
  supabase/            # browser + server clients, middleware helper
  data/                # seed.ts, ai-summaries.ts
  store.ts             # reactive client store with localStorage persistence
  health.ts            # computeHealth, deliveryConfidence
  format.ts            # date, hours, deadline helpers
  constants.ts         # STATUSES, PRIORITIES, color maps
supabase/migrations/   # 0001_initial.sql
```

---

## Keyboard shortcuts

| Shortcut | Action |
|---|---|
| `⌘ K` / `Ctrl K` | Open command palette |

---

## Notes

- Dark mode is the showcase experience. Light mode tokens are defined but the visual hierarchy is tuned for dark.
- Animations respect `prefers-reduced-motion`.
- The app works fully without any external services. Drop in Supabase credentials at any time to switch to a persisted backend.
