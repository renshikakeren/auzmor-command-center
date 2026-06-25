import { cn } from "@/lib/utils";
import { PRIORITY_STYLES, type Priority } from "@/lib/constants";

export function PriorityPill({
  priority,
  className,
  size = "default",
}: {
  priority: Priority;
  className?: string;
  size?: "default" | "sm";
}) {
  const s = PRIORITY_STYLES[priority];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border font-medium",
        s.bg,
        s.border,
        s.text,
        size === "sm" ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-0.5 text-xs",
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", s.dot)} />
      {priority}
    </span>
  );
}
