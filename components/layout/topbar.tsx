"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bell, Search, Plus, Settings as SettingsIcon, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { MemberAvatar } from "@/components/shared/member-avatar";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { RoleSwitcher } from "@/components/layout/role-switcher";
import { useEodModal } from "@/components/operations/eod-modal-provider";
import { useStore, useStoreApi } from "@/lib/store";
import { CommandPalette } from "@/components/layout/command-palette";
import { timeAgo } from "@/lib/format";
import { cn } from "@/lib/utils";

export function Topbar() {
  const [cmdOpen, setCmdOpen] = React.useState(false);
  const router = useRouter();
  const me = useStore((s) => s.currentUser);
  const viewRole = useStore((s) => s.viewRole);
  const notifications = useStore((s) => s.notifications);
  const api = useStoreApi();
  const { openEod } = useEodModal();
  const unread = notifications.filter((n) => !n.read_at);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCmdOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-20 h-16 border-b border-white/[0.04] bg-[#050505]/70 backdrop-blur-2xl">
      <div className="flex h-full items-center gap-3 px-6">
        <button
          onClick={() => setCmdOpen(true)}
          className="group flex h-9 flex-1 max-w-md items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 text-sm text-zinc-500 transition-colors hover:border-white/[0.10] hover:bg-white/[0.04]"
        >
          <Search className="h-3.5 w-3.5" />
          <span className="flex-1 text-left">Search projects, people, tasks…</span>
          <span className="rounded border border-white/[0.08] bg-white/[0.04] px-1.5 py-0.5 text-[10px] font-mono text-zinc-400">
            ⌘K
          </span>
        </button>

        <div className="ml-auto flex items-center gap-1.5">
          {/* Manager-only: in member view the workspace already has its own
              "Log my EOD update" action, so this would be redundant. */}
          {viewRole !== "member" && (
            <Button
              variant="secondary"
              size="sm"
              onClick={openEod}
              className="hidden lg:inline-flex"
            >
              <Plus className="h-3.5 w-3.5" />
              New Update
            </Button>
          )}

          <RoleSwitcher />

          <ThemeToggle />

          <Popover>
            <PopoverTrigger asChild>
              <button className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.02] text-zinc-300 transition-colors hover:bg-white/[0.04]">
                <Bell className="h-4 w-4" />
                {unread.length > 0 && (
                  <span className="absolute right-1 top-1 flex h-1.5 w-1.5 rounded-full bg-rose-500" />
                )}
              </button>
            </PopoverTrigger>
            <PopoverContent
              align="end"
              className="w-[360px] p-0 max-h-[480px] overflow-hidden"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06]">
                <div>
                  <div className="text-sm font-semibold text-zinc-100">
                    Notifications
                  </div>
                  <div className="text-[11px] text-zinc-500">
                    {unread.length} unread
                  </div>
                </div>
                <button
                  className="text-[11px] text-zinc-400 hover:text-zinc-200"
                  onClick={() => api.markAllNotificationsRead()}
                >
                  Mark all read
                </button>
              </div>
              <div className="max-h-[380px] overflow-y-auto">
                {notifications.slice(0, 8).map((n) => (
                  <button
                    key={n.id}
                    onClick={() => {
                      api.markNotificationRead(n.id);
                      if (n.link) router.push(n.link);
                    }}
                    className={cn(
                      "block w-full text-left px-4 py-3 border-b border-white/[0.04] transition-colors hover:bg-white/[0.025]",
                      !n.read_at && "bg-white/[0.012]"
                    )}
                  >
                    <div className="flex items-start gap-2.5">
                      <span
                        className={cn(
                          "mt-1.5 inline-flex h-1.5 w-1.5 shrink-0 rounded-full",
                          n.severity === "Critical"
                            ? "bg-rose-500"
                            : n.severity === "High"
                              ? "bg-amber-500"
                              : n.severity === "Medium"
                                ? "bg-blue-500"
                                : "bg-zinc-500"
                        )}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-medium text-zinc-200 line-clamp-1">
                          {n.title}
                        </div>
                        <div className="text-[11px] text-zinc-500 line-clamp-2 mt-0.5">
                          {n.body}
                        </div>
                        <div className="text-[10px] text-zinc-600 mt-1">
                          {timeAgo(n.created_at)}
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
              <div className="p-2 border-t border-white/[0.06]">
                <Button variant="ghost" size="sm" asChild className="w-full">
                  <Link href="/notifications">View all</Link>
                </Button>
              </div>
            </PopoverContent>
          </Popover>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.02] py-1 pl-1 pr-2.5 transition-colors hover:bg-white/[0.04]">
                <MemberAvatar name={me.full_name} size="sm" />
                <div className="hidden md:flex flex-col text-left leading-tight">
                  <span className="text-xs font-medium text-zinc-200">
                    {me.full_name}
                  </span>
                  <span className="text-[10px] text-zinc-500">{me.role}</span>
                </div>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>{me.email}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/settings">
                  <SettingsIcon /> Settings
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/login">
                  <LogOut /> Sign out
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <CommandPalette open={cmdOpen} onOpenChange={setCmdOpen} />
    </header>
  );
}
