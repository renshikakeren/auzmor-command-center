"use client";

import { Search, LayoutGrid, List, Plus, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export type ProjectFiltersState = {
  q: string;
  client: string;
  status: string;
  health: string;
  priority: string;
  sort: string;
  view: "grid" | "table";
};

export function ProjectFilters({
  state,
  onChange,
  onNew,
}: {
  state: ProjectFiltersState;
  onChange: (s: ProjectFiltersState) => void;
  onNew?: () => void;
}) {
  const clients = useStore((s) => s.clients);
  const cleared =
    state.q === "" &&
    state.client === "all" &&
    state.status === "all" &&
    state.health === "all" &&
    state.priority === "all";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="relative flex-1 min-w-[220px]">
        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-500 pointer-events-none" />
        <Input
          value={state.q}
          onChange={(e) => onChange({ ...state, q: e.target.value })}
          placeholder="Search projects, tags…"
          className="pl-8"
        />
      </div>
      <Select
        value={state.client}
        onValueChange={(v) => onChange({ ...state, client: v })}
      >
        <SelectTrigger className="w-[150px]">
          <SelectValue placeholder="Client" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All clients</SelectItem>
          {clients.map((c) => (
            <SelectItem key={c.id} value={c.id}>
              {c.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select
        value={state.health}
        onValueChange={(v) => onChange({ ...state, health: v })}
      >
        <SelectTrigger className="w-[140px]">
          <SelectValue placeholder="Health" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All health</SelectItem>
          <SelectItem value="green">On Track</SelectItem>
          <SelectItem value="amber">Attention</SelectItem>
          <SelectItem value="rose">At Risk</SelectItem>
        </SelectContent>
      </Select>
      <Select
        value={state.status}
        onValueChange={(v) => onChange({ ...state, status: v })}
      >
        <SelectTrigger className="w-[140px]">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All status</SelectItem>
          <SelectItem value="Not Started">Not Started</SelectItem>
          <SelectItem value="In Progress">In Progress</SelectItem>
          <SelectItem value="Review">Review</SelectItem>
          <SelectItem value="Blocked">Blocked</SelectItem>
          <SelectItem value="Done">Done</SelectItem>
        </SelectContent>
      </Select>
      <Select
        value={state.priority}
        onValueChange={(v) => onChange({ ...state, priority: v })}
      >
        <SelectTrigger className="w-[140px]">
          <SelectValue placeholder="Priority" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All priority</SelectItem>
          <SelectItem value="Critical">Critical</SelectItem>
          <SelectItem value="High">High</SelectItem>
          <SelectItem value="Medium">Medium</SelectItem>
          <SelectItem value="Low">Low</SelectItem>
        </SelectContent>
      </Select>
      <Select
        value={state.sort}
        onValueChange={(v) => onChange({ ...state, sort: v })}
      >
        <SelectTrigger className="w-[150px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="deadline">Deadline</SelectItem>
          <SelectItem value="health">Health</SelectItem>
          <SelectItem value="progress">Progress</SelectItem>
          <SelectItem value="name">Name</SelectItem>
        </SelectContent>
      </Select>
      {!cleared && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() =>
            onChange({
              ...state,
              q: "",
              client: "all",
              status: "all",
              health: "all",
              priority: "all",
            })
          }
        >
          <X className="h-3 w-3" /> Clear
        </Button>
      )}
      <div className="ml-auto flex items-center gap-1.5">
        <div className="flex items-center rounded-lg border border-white/[0.06] bg-white/[0.02] p-0.5">
          <button
            onClick={() => onChange({ ...state, view: "grid" })}
            className={cn(
              "h-7 px-2 rounded-md text-xs transition-colors",
              state.view === "grid"
                ? "bg-white/[0.06] text-zinc-100"
                : "text-zinc-500 hover:text-zinc-300"
            )}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => onChange({ ...state, view: "table" })}
            className={cn(
              "h-7 px-2 rounded-md text-xs transition-colors",
              state.view === "table"
                ? "bg-white/[0.06] text-zinc-100"
                : "text-zinc-500 hover:text-zinc-300"
            )}
          >
            <List className="h-3.5 w-3.5" />
          </button>
        </div>
        {onNew && (
          <Button variant="primary" size="sm" onClick={onNew}>
            <Plus className="h-3 w-3" /> New Project
          </Button>
        )}
      </div>
    </div>
  );
}
