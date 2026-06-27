"use client";

// Client-side store: hydrates from seeded data, persists mutations to localStorage.
// The Supabase schema and clients exist (lib/supabase/*) for production use;
// this store keeps the demo bulletproof regardless of env configuration.

import * as React from "react";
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
  ACTIVITY,
  CURRENT_USER,
} from "@/lib/data/seed";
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

export type ViewRole = "manager" | "member";

export interface StoreState {
  users: User[];
  clients: Client[];
  projects: Project[];
  tasks: Task[];
  updates: Update[];
  blockers: Blocker[];
  standups: Standup[];
  standup_entries: StandupEntry[];
  meetings: Meeting[];
  notifications: Notification[];
  deliverables: Deliverable[];
  dependencies: Dependency[];
  activity: ActivityEntry[];
  currentUser: User;
  /** Demo-only UI state: which view is shown (no real auth). Persisted. */
  viewRole: ViewRole;
}

const STORAGE_KEY = "auzmor-command-center-store-v1";

function freshSeed(): StoreState {
  return {
    users: USERS,
    clients: CLIENTS,
    projects: PROJECTS,
    tasks: TASKS,
    updates: UPDATES,
    blockers: BLOCKERS,
    standups: STANDUPS,
    standup_entries: STANDUP_ENTRIES,
    meetings: MEETINGS,
    notifications: NOTIFICATIONS,
    deliverables: DELIVERABLES,
    dependencies: DEPENDENCIES,
    activity: ACTIVITY,
    currentUser: CURRENT_USER,
    viewRole: "manager",
  };
}

type Listener = () => void;

class Store {
  private state: StoreState = freshSeed();
  private listeners = new Set<Listener>();
  private hydrated = false;

  hydrate() {
    if (this.hydrated || typeof window === "undefined") return;
    this.hydrated = true;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StoreState>;
        this.state = { ...this.state, ...parsed };
      }
    } catch {
      // ignore corrupt cache
    }
    this.emit();
  }

  getState(): StoreState {
    return this.state;
  }

  subscribe(fn: Listener) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private emit() {
    this.listeners.forEach((fn) => fn());
  }

  private persist() {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // ignore quota
    }
  }

  update<K extends keyof StoreState>(key: K, value: StoreState[K]) {
    this.state = { ...this.state, [key]: value };
    this.persist();
    this.emit();
  }

  reset() {
    this.state = freshSeed();
    this.persist();
    this.emit();
  }

  addUpdate(u: Update) {
    this.update("updates", [u, ...this.state.updates]);
    this.update("activity", [
      {
        id: `act-${Date.now()}`,
        actor_id: u.author_id,
        entity_type: "update",
        entity_id: u.id,
        action: "update_created",
        payload: {
          project_name:
            this.state.projects.find((p) => p.id === u.project_id)?.name ?? "",
          verb: "posted an EOD update on",
        },
        created_at: new Date().toISOString(),
      },
      ...this.state.activity,
    ]);
  }

  setTaskStatus(taskId: string, status: Task["status"]) {
    const updated = this.state.tasks.map((t) =>
      t.id === taskId ? { ...t, status } : t
    );
    this.update("tasks", updated);
  }

  markNotificationRead(id: string) {
    const updated = this.state.notifications.map((n) =>
      n.id === id ? { ...n, read_at: new Date().toISOString() } : n
    );
    this.update("notifications", updated);
  }

  markAllNotificationsRead() {
    const updated = this.state.notifications.map((n) =>
      n.read_at ? n : { ...n, read_at: new Date().toISOString() }
    );
    this.update("notifications", updated);
  }

  addProject(p: Project) {
    this.update("projects", [p, ...this.state.projects]);
  }

  setViewRole(role: ViewRole) {
    this.update("viewRole", role);
  }
}

export const store = new Store();

export function useStore<T>(selector: (state: StoreState) => T): T {
  const [, force] = React.useReducer((x: number) => x + 1, 0);
  React.useEffect(() => {
    store.hydrate();
    const unsubscribe = store.subscribe(() => force());
    return () => {
      unsubscribe();
    };
  }, []);
  return selector(store.getState());
}

export function useStoreApi() {
  return store;
}
