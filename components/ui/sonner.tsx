"use client";

import { Toaster as Sonner } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => (
  <Sonner
    className="toaster group"
    toastOptions={{
      classNames: {
        toast:
          "group toast group-[.toaster]:bg-zinc-950/95 group-[.toaster]:backdrop-blur-2xl group-[.toaster]:border group-[.toaster]:border-white/[0.08] group-[.toaster]:text-zinc-100 group-[.toaster]:shadow-2xl",
        description: "group-[.toast]:text-zinc-400",
        actionButton:
          "group-[.toast]:bg-emerald-500 group-[.toast]:text-emerald-950",
        cancelButton:
          "group-[.toast]:bg-white/[0.06] group-[.toast]:text-zinc-300",
      },
    }}
    {...props}
  />
);

export { Toaster };
