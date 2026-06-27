-- Auzmor Command Center — initial schema
-- Run this in the Supabase SQL editor of your project.

create extension if not exists "pgcrypto";

-- ── helper: set updated_at on row update
create or replace function set_updated_at() returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- ── users (app-level profile, separate from auth.users)
create table if not exists public.users (
  id text primary key default ('id-' || replace(gen_random_uuid()::text, '-', '')),
  email text unique not null,
  full_name text not null,
  avatar_url text,
  role text default 'Member',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
drop trigger if exists users_set_updated_at on public.users;
create trigger users_set_updated_at before update on public.users
  for each row execute function set_updated_at();

-- ── clients
create table if not exists public.clients (
  id text primary key default ('id-' || replace(gen_random_uuid()::text, '-', '')),
  name text not null,
  logo_url text,
  color text default '#10b981',
  created_at timestamptz default now()
);

-- ── projects
create table if not exists public.projects (
  id text primary key default ('id-' || replace(gen_random_uuid()::text, '-', '')),
  name text not null,
  client_id text references public.clients(id) on delete set null,
  description text,
  priority text default 'Medium' check (priority in ('Low','Medium','High','Critical')),
  status text default 'In Progress' check (status in ('Not Started','In Progress','Review','Blocked','Done')),
  health text default 'green' check (health in ('green','amber','rose')),
  deadline timestamptz,
  start_date timestamptz,
  requested_by text,
  progress_pct int default 0 check (progress_pct between 0 and 100),
  tags text[] default '{}',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create index if not exists projects_status_health_deadline_idx
  on public.projects (status, health, deadline);

drop trigger if exists projects_set_updated_at on public.projects;
create trigger projects_set_updated_at before update on public.projects
  for each row execute function set_updated_at();

-- ── project_members
create table if not exists public.project_members (
  project_id text references public.projects(id) on delete cascade,
  user_id text references public.users(id) on delete cascade,
  role text default 'contributor',
  primary key (project_id, user_id)
);

-- ── deliverables
create table if not exists public.deliverables (
  id text primary key default ('id-' || replace(gen_random_uuid()::text, '-', '')),
  project_id text references public.projects(id) on delete cascade,
  title text not null,
  due_date timestamptz,
  status text default 'Pending' check (status in ('Pending','In Progress','Done')),
  created_at timestamptz default now()
);

-- ── dependencies
create table if not exists public.dependencies (
  id text primary key default ('id-' || replace(gen_random_uuid()::text, '-', '')),
  project_id text references public.projects(id) on delete cascade,
  depends_on_project_id text references public.projects(id) on delete cascade,
  note text,
  created_at timestamptz default now()
);

-- ── tasks
create table if not exists public.tasks (
  id text primary key default ('id-' || replace(gen_random_uuid()::text, '-', '')),
  project_id text references public.projects(id) on delete cascade,
  parent_task_id text references public.tasks(id) on delete set null,
  title text not null,
  description text,
  assignee_id text references public.users(id) on delete set null,
  status text default 'Not Started' check (status in ('Not Started','In Progress','Review','Blocked','Done')),
  priority text default 'Medium' check (priority in ('Low','Medium','High','Critical')),
  due_date timestamptz,
  hours_estimate numeric default 0,
  hours_logged numeric default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create index if not exists tasks_project_status_idx on public.tasks (project_id, status);
drop trigger if exists tasks_set_updated_at on public.tasks;
create trigger tasks_set_updated_at before update on public.tasks
  for each row execute function set_updated_at();

-- ── updates (EOD/morning)
create table if not exists public.updates (
  id text primary key default ('id-' || replace(gen_random_uuid()::text, '-', '')),
  project_id text references public.projects(id) on delete cascade,
  task_id text references public.tasks(id) on delete set null,
  author_id text references public.users(id) on delete set null,
  type text default 'eod' check (type in ('morning','eod')),
  date timestamptz default now(),
  body text,
  hours numeric default 0,
  next_steps text,
  blockers_text text,
  status text,
  priority text,
  requested_by text,
  created_at timestamptz default now()
);
create index if not exists updates_project_date_idx on public.updates (project_id, date desc);

-- ── blockers
create table if not exists public.blockers (
  id text primary key default ('id-' || replace(gen_random_uuid()::text, '-', '')),
  project_id text references public.projects(id) on delete cascade,
  task_id text references public.tasks(id) on delete set null,
  reporter_id text references public.users(id) on delete set null,
  severity text check (severity in ('Low','Medium','High','Critical')) default 'Medium',
  title text not null,
  description text,
  status text default 'open' check (status in ('open','mitigated','resolved')),
  opened_at timestamptz default now(),
  resolved_at timestamptz
);
create index if not exists blockers_status_opened_idx on public.blockers (status, opened_at desc);

-- ── standups
create table if not exists public.standups (
  id text primary key default ('id-' || replace(gen_random_uuid()::text, '-', '')),
  date timestamptz default now(),
  project_id text references public.projects(id) on delete set null,
  summary text,
  decisions text[] default '{}',
  follow_ups text[] default '{}',
  action_items jsonb default '[]'::jsonb,
  created_at timestamptz default now()
);

create table if not exists public.standup_entries (
  id text primary key default ('id-' || replace(gen_random_uuid()::text, '-', '')),
  standup_id text references public.standups(id) on delete cascade,
  user_id text references public.users(id) on delete set null,
  yesterday text,
  today text,
  blockers text,
  created_at timestamptz default now()
);

-- ── meetings
create table if not exists public.meetings (
  id text primary key default ('id-' || replace(gen_random_uuid()::text, '-', '')),
  project_id text references public.projects(id) on delete cascade,
  title text not null,
  scheduled_at timestamptz,
  notes text,
  decisions text[] default '{}',
  created_at timestamptz default now()
);

-- ── comments
create table if not exists public.comments (
  id text primary key default ('id-' || replace(gen_random_uuid()::text, '-', '')),
  entity_type text not null,
  entity_id text not null,
  author_id text references public.users(id) on delete set null,
  body text,
  created_at timestamptz default now()
);

-- ── notifications
create table if not exists public.notifications (
  id text primary key default ('id-' || replace(gen_random_uuid()::text, '-', '')),
  user_id text references public.users(id) on delete cascade,
  type text not null,
  title text not null,
  body text,
  severity text default 'Medium',
  link text,
  read_at timestamptz,
  created_at timestamptz default now()
);
create index if not exists notifications_user_read_idx on public.notifications (user_id, read_at);

-- ── ai_summaries
create table if not exists public.ai_summaries (
  id text primary key default ('id-' || replace(gen_random_uuid()::text, '-', '')),
  scope text not null check (scope in ('executive','project','standup','operations','risk')),
  scope_id text,
  title text not null,
  body text,
  generated_at timestamptz default now(),
  metrics jsonb default '{}'::jsonb,
  severity text default 'info'
);

-- ── activity log
create table if not exists public.activity_log (
  id text primary key default ('id-' || replace(gen_random_uuid()::text, '-', '')),
  actor_id text references public.users(id) on delete set null,
  entity_type text not null,
  entity_id text,
  action text not null,
  payload jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

-- ── trigger: when a Critical/High blocker opens, drop a notification for project leads
create or replace function notify_on_blocker_open() returns trigger as $$
begin
  if new.status = 'open' and new.severity in ('High','Critical') then
    insert into public.notifications (user_id, type, title, body, severity, link, created_at)
    select pm.user_id,
           'blocker_opened',
           'New ' || new.severity || ' blocker — ' || new.title,
           coalesce(new.description, ''),
           new.severity,
           '/projects/' || new.project_id::text,
           now()
    from public.project_members pm
    where pm.project_id = new.project_id;
  end if;
  return new;
end;
$$ language plpgsql;

drop trigger if exists blockers_notify on public.blockers;
create trigger blockers_notify after insert on public.blockers
  for each row execute function notify_on_blocker_open();

-- ── RLS (demo: permissive for authenticated)
alter table public.users enable row level security;
alter table public.clients enable row level security;
alter table public.projects enable row level security;
alter table public.project_members enable row level security;
alter table public.deliverables enable row level security;
alter table public.dependencies enable row level security;
alter table public.tasks enable row level security;
alter table public.updates enable row level security;
alter table public.blockers enable row level security;
alter table public.standups enable row level security;
alter table public.standup_entries enable row level security;
alter table public.meetings enable row level security;
alter table public.comments enable row level security;
alter table public.notifications enable row level security;
alter table public.ai_summaries enable row level security;
alter table public.activity_log enable row level security;

do $$
declare t text;
begin
  for t in select unnest(array[
    'users','clients','projects','project_members','deliverables','dependencies',
    'tasks','updates','blockers','standups','standup_entries','meetings','comments',
    'notifications','ai_summaries','activity_log'])
  loop
    execute format('drop policy if exists "%1$s_all" on public.%1$s', t);
    execute format(
      'create policy "%1$s_all" on public.%1$s for all using (true) with check (true)',
      t
    );
  end loop;
end$$;
