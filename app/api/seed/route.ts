import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import {
  USERS,
  CLIENTS,
  PROJECTS,
  TASKS,
  UPDATES,
  BLOCKERS,
  STANDUPS,
  STANDUP_ENTRIES,
  MEETINGS,
  NOTIFICATIONS,
  DELIVERABLES,
  DEPENDENCIES,
} from "@/lib/data/seed";
import {
  AI_EXECUTIVE,
  AI_STANDUP_TODAY,
  AI_OPERATIONS,
  AI_RISKS,
  AI_PROJECT,
} from "@/lib/data/ai-summaries";

// Seeds a connected Supabase project with the same data the demo uses locally.
// Requires SUPABASE_SERVICE_ROLE_KEY (server-only) in .env.local.
export async function POST() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local before seeding.",
      },
      { status: 400 }
    );
  }

  const supabase = createClient(url, key, {
    auth: { persistSession: false },
  });

  const aiSummaries = [
    AI_EXECUTIVE,
    AI_STANDUP_TODAY,
    AI_OPERATIONS,
    ...AI_RISKS,
    ...Object.values(AI_PROJECT),
  ].map(({ id, scope, scope_id, title, body, generated_at, metrics, severity }) => ({
    id,
    scope,
    scope_id,
    title,
    body,
    generated_at,
    metrics,
    severity: severity ?? "info",
  }));

  const inserts: Array<[string, unknown[]]> = [
    ["users", USERS],
    ["clients", CLIENTS],
    [
      "projects",
      PROJECTS.map(({ members, ...p }) => p),
    ],
    [
      "project_members",
      PROJECTS.flatMap((p) =>
        p.members.map((uid) => ({ project_id: p.id, user_id: uid }))
      ),
    ],
    ["deliverables", DELIVERABLES],
    ["dependencies", DEPENDENCIES],
    ["tasks", TASKS],
    ["updates", UPDATES],
    ["blockers", BLOCKERS],
    [
      "standups",
      STANDUPS.map(({ action_items, ...rest }) => ({
        ...rest,
        action_items,
      })),
    ],
    ["standup_entries", STANDUP_ENTRIES],
    ["meetings", MEETINGS],
    ["notifications", NOTIFICATIONS],
    ["ai_summaries", aiSummaries],
  ];

  const results: Record<string, number | string> = {};
  for (const [table, rows] of inserts) {
    if (rows.length === 0) {
      results[table] = 0;
      continue;
    }
    const onConflict =
      table === "project_members" ? "project_id,user_id" : "id";
    const { error } = await supabase
      .from(table)
      .upsert(rows as never, { onConflict, count: "exact" });
    if (error) {
      results[table] = `error: ${error.message}`;
    } else {
      results[table] = rows.length;
    }
  }

  return NextResponse.json({ ok: true, results });
}
