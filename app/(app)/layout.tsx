"use client";

import * as React from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { PageTransition } from "@/components/shared/page-transition";
import { EodModalProvider } from "@/components/operations/eod-modal-provider";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = React.useState(false);

  React.useEffect(() => {
    const stored = localStorage.getItem("sidebar:collapsed");
    if (stored === "true") setCollapsed(true);
    const obs = () => {
      const s = localStorage.getItem("sidebar:collapsed");
      setCollapsed(s === "true");
    };
    window.addEventListener("storage", obs);
    window.addEventListener("auzmor:sidebar", obs);
    return () => {
      window.removeEventListener("storage", obs);
      window.removeEventListener("auzmor:sidebar", obs);
    };
  }, []);

  return (
    <EodModalProvider>
      <div className="min-h-screen bg-background text-foreground">
        <Sidebar />
        <div
          style={{
            marginLeft: collapsed ? 72 : 248,
            transition: "margin-left 0.22s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <Topbar />
          <main className="px-6 py-8 max-w-[1500px] mx-auto">
            <PageTransition>{children}</PageTransition>
          </main>
        </div>
      </div>
    </EodModalProvider>
  );
}
