import type { Status, Priority, Health } from "./constants";

export type User = {
  id: string;
  email: string;
  full_name: string;
  avatar_url: string | null;
  role: string;
};

export type Client = {
  id: string;
  name: string;
  logo_url: string | null;
  color: string;
};

export type Project = {
  id: string;
  name: string;
  client_id: string;
  description: string;
  priority: Priority;
  status: Status;
  health: Health;
  deadline: string; // ISO
  start_date: string;
  requested_by: string;
  progress_pct: number;
  tags: string[];
  members: string[]; // user ids
};

export type Deliverable = {
  id: string;
  project_id: string;
  title: string;
  due_date: string;
  status: "Pending" | "In Progress" | "Done";
};

export type Dependency = {
  id: string;
  project_id: string;
  depends_on_project_id: string;
  note: string;
};

export type Task = {
  id: string;
  project_id: string;
  title: string;
  description: string;
  assignee_id: string;
  status: Status;
  priority: Priority;
  due_date: string;
  hours_estimate: number;
  hours_logged: number;
};

export type Update = {
  id: string;
  project_id: string;
  task_id: string | null;
  author_id: string;
  type: "morning" | "eod";
  date: string;
  body: string;
  hours: number;
  next_steps: string;
  blockers_text: string;
  status: Status;
  priority: Priority;
  requested_by: string;
};

export type Blocker = {
  id: string;
  project_id: string;
  task_id: string | null;
  reporter_id: string;
  severity: "Low" | "Medium" | "High" | "Critical";
  title: string;
  description: string;
  status: "open" | "mitigated" | "resolved";
  opened_at: string;
  resolved_at: string | null;
};

export type Standup = {
  id: string;
  date: string;
  project_id: string | null;
  summary: string;
  decisions: string[];
  follow_ups: string[];
  action_items: { text: string; owner: string }[];
};

export type StandupEntry = {
  id: string;
  standup_id: string;
  user_id: string;
  yesterday: string;
  today: string;
  blockers: string;
};

export type Meeting = {
  id: string;
  project_id: string;
  title: string;
  scheduled_at: string;
  notes: string;
  decisions: string[];
};

export type Notification = {
  id: string;
  user_id: string;
  type:
    | "missing_eod"
    | "blocker_opened"
    | "deadline_soon"
    | "high_risk"
    | "delayed"
    | "ai_insight";
  title: string;
  body: string;
  severity: "Low" | "Medium" | "High" | "Critical";
  link: string | null;
  read_at: string | null;
  created_at: string;
};

export type AISummary = {
  id: string;
  scope: "executive" | "project" | "standup" | "operations" | "risk";
  scope_id: string | null;
  title: string;
  body: string;
  generated_at: string;
  metrics: Record<string, number | string>;
  severity?: "info" | "warning" | "critical";
};

export type ActivityEntry = {
  id: string;
  actor_id: string;
  entity_type: "project" | "task" | "update" | "blocker" | "standup";
  entity_id: string;
  action: string;
  payload: Record<string, unknown>;
  created_at: string;
};
