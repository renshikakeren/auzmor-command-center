"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Sparkles,
  FolderKanban,
  Activity,
  Users,
  KanbanSquare,
  GanttChartSquare,
  Calendar,
  BarChart3,
  Bell,
  Settings,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useStore } from "@/lib/store";
import { AuzmorLogo } from "@/components/shared/auzmor-logo";

const NAV = [
  {
    label: "Overview",
    items: [
      { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
      { href: "/ai-insights", icon: Sparkles, label: "AI Insights" },
    ],
  },
  {
    label: "Operations",
    items: [
      { href: "/projects", icon: FolderKanban, label: "Projects" },
      { href: "/operations", icon: Activity, label: "Operations" },
      { href: "/standups", icon: Users, label: "Standups" },
    ],
  },
  {
    label: "Views",
    items: [
      { href: "/kanban", icon: KanbanSquare, label: "Kanban" },
      { href: "/timeline", icon: GanttChartSquare, label: "Timeline" },
      { href: "/calendar", icon: Calendar, label: "Calendar" },
    ],
  },
  {
    label: "Insights",
    items: [
      { href: "/analytics", icon: BarChart3, label: "Analytics" },
      { href: "/notifications", icon: Bell, label: "Notifications" },
    ],
  },
  {
    label: "Account",
    items: [{ href: "/settings", icon: Settings, label: "Settings" }],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = React.useState<boolean>(false);
  const notifications = useStore((s) => s.notifications);
  const unread = notifications.filter((n) => !n.read_at).length;

  React.useEffect(() => {
    const stored = localStorage.getItem("sidebar:collapsed");
    if (stored === "true") setCollapsed(true);
  }, []);

  const toggle = () => {
    setCollapsed((v) => {
      const next = !v;
      localStorage.setItem("sidebar:collapsed", String(next));
      window.dispatchEvent(new Event("auzmor:sidebar"));
      return next;
    });
  };

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 248 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed left-0 top-0 z-30 h-screen shrink-0 border-r border-white/[0.06]",
        "bg-[#070708]/80 backdrop-blur-2xl"
      )}
    >
      <div className="flex h-full flex-col">
        {/* logo */}
        <div className="flex h-16 items-center px-4 border-b border-white/[0.04]">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white ring-1 ring-black/[0.06]">
              <AuzmorLogo className="h-5 w-5" />
            </div>
            <AnimatePresence initial={false}>
              {!collapsed && (
                <motion.div
                  initial={{ opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -4 }}
                  transition={{ duration: 0.15 }}
                  className="flex flex-col leading-tight"
                >
                  <span className="text-sm font-semibold tracking-tight text-zinc-50">
                    Auzmor
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-emerald-400/80">
                    Command Center
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* nav */}
        <nav className="flex-1 overflow-y-auto py-4 no-scrollbar">
          {NAV.map((group, gi) => (
            <div key={gi} className="mb-3 px-2">
              <AnimatePresence initial={false}>
                {!collapsed && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="px-2 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-600"
                  >
                    {group.label}
                  </motion.div>
                )}
              </AnimatePresence>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const active =
                    pathname === item.href ||
                    (item.href !== "/dashboard" &&
                      pathname.startsWith(item.href));
                  const showBadge =
                    item.href === "/notifications" && unread > 0;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                        active
                          ? "text-zinc-50 bg-white/[0.04]"
                          : "text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.025]"
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="sidebar-active"
                          className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[2px] rounded-r bg-gradient-to-b from-emerald-400 to-blue-500"
                          transition={{ duration: 0.2 }}
                        />
                      )}
                      <item.icon
                        className={cn(
                          "h-4 w-4 shrink-0 transition-colors",
                          active ? "text-emerald-400" : "text-zinc-500 group-hover:text-zinc-300"
                        )}
                      />
                      <AnimatePresence initial={false}>
                        {!collapsed && (
                          <motion.span
                            initial={{ opacity: 0, x: -4 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -4 }}
                            transition={{ duration: 0.15 }}
                            className="font-medium"
                          >
                            {item.label}
                          </motion.span>
                        )}
                      </AnimatePresence>
                      {showBadge && (
                        <span
                          className={cn(
                            "ml-auto flex items-center justify-center rounded-md bg-rose-500/15 px-2 text-[10px] font-semibold text-rose-300 border border-rose-500/30",
                            collapsed && "absolute right-1.5 top-1.5 ml-0 h-3.5 w-3.5 p-0"
                          )}
                        >
                          {collapsed ? "" : unread}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* footer */}
        <div className="border-t border-white/[0.04] p-3">
          <button
            onClick={toggle}
            className={cn(
              "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-zinc-500 transition-colors hover:bg-white/[0.04] hover:text-zinc-300"
            )}
          >
            {collapsed ? (
              <ChevronsRight className="h-3.5 w-3.5" />
            ) : (
              <ChevronsLeft className="h-3.5 w-3.5" />
            )}
            {!collapsed && <span>Collapse</span>}
          </button>
        </div>
      </div>
    </motion.aside>
  );
}
