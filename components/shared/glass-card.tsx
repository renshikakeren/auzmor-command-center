"use client";

import * as React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  hover?: boolean;
  variant?: "default" | "strong";
}

export const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, hover = true, variant = "default", ...props }, ref) => (
    <motion.div
      ref={ref}
      whileHover={
        hover
          ? { y: -2, transition: { duration: 0.2, ease: "easeOut" } }
          : undefined
      }
      className={cn(
        "rounded-[var(--radius-card)]",
        variant === "default" ? "glass" : "glass-strong",
        hover &&
          "transition-shadow hover:border-white/[0.10] hover:shadow-[0_16px_48px_-16px_rgba(0,0,0,0.7)]",
        className
      )}
      {...props}
    />
  )
);
GlassCard.displayName = "GlassCard";
