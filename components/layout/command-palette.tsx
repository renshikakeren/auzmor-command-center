"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FolderKanban,
  Sparkles,
  Activity,
  Users,
  KanbanSquare,
  GanttChartSquare,
  Calendar,
  BarChart3,
  Bell,
  Settings,
  Search,
} from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command";
import { useStore } from "@/lib/store";

const NAV = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, hint: "G D" },
  { href: "/projects", label: "Projects", icon: FolderKanban, hint: "G P" },
  { href: "/operations", label: "Operations / EOD", icon: Activity, hint: "G O" },
  { href: "/standups", label: "Standups", icon: Users, hint: "G S" },
  { href: "/ai-insights", label: "AI Insights", icon: Sparkles, hint: "G I" },
  { href: "/kanban", label: "Kanban", icon: KanbanSquare, hint: "G K" },
  { href: "/timeline", label: "Timeline", icon: GanttChartSquare, hint: "G T" },
  { href: "/calendar", label: "Calendar", icon: Calendar, hint: "G C" },
  { href: "/analytics", label: "Analytics", icon: BarChart3, hint: "G A" },
  { href: "/notifications", label: "Notifications", icon: Bell, hint: "G N" },
  { href: "/settings", label: "Settings", icon: Settings, hint: "G ," },
];

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const router = useRouter();
  const projects = useStore((s) => s.projects);
  const users = useStore((s) => s.users);

  const go = (href: string) => {
    onOpenChange(false);
    router.push(href);
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Search projects, people, modules…" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Navigation">
          {NAV.map((n) => (
            <CommandItem key={n.href} onSelect={() => go(n.href)}>
              <n.icon /> {n.label}
              <CommandShortcut>{n.hint}</CommandShortcut>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Projects">
          {projects.slice(0, 8).map((p) => (
            <CommandItem
              key={p.id}
              onSelect={() => go(`/projects/${p.id}`)}
            >
              <FolderKanban /> {p.name}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="People">
          {users.slice(0, 6).map((u) => (
            <CommandItem
              key={u.id}
              onSelect={() => go(`/operations?person=${u.id}`)}
            >
              <Search /> {u.full_name}
              <span className="ml-auto text-[10px] text-zinc-600">{u.role}</span>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
