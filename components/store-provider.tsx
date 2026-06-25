"use client";

import * as React from "react";
import { store } from "@/lib/store";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  React.useEffect(() => {
    store.hydrate();
  }, []);
  return <>{children}</>;
}
