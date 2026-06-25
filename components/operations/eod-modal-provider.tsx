"use client";

import * as React from "react";
import { EodFormDrawer } from "@/components/operations/eod-form-drawer";

type EodModalContextValue = { openEod: () => void };

const EodModalContext = React.createContext<EodModalContextValue | null>(null);

/**
 * Opens the global "New EOD update" modal in place, so any trigger (top bar,
 * Missing EOD card, etc.) shows it without navigating away. The modal lives
 * once at the app layout level; after a successful save it just closes and
 * the reactive store updates every view live — no redirect.
 */
export function useEodModal(): EodModalContextValue {
  const ctx = React.useContext(EodModalContext);
  if (!ctx) {
    throw new Error("useEodModal must be used within an EodModalProvider");
  }
  return ctx;
}

export function EodModalProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  const value = React.useMemo(() => ({ openEod: () => setOpen(true) }), []);

  return (
    <EodModalContext.Provider value={value}>
      {children}
      <EodFormDrawer open={open} onOpenChange={setOpen} />
    </EodModalContext.Provider>
  );
}
