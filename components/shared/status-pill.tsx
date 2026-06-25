import { cn } from "@/lib/utils";
import { STATUS_STYLES, type Status } from "@/lib/constants";

export function StatusPill({
  status,
  className,
  size = "default",
}: {
  status: Status;
  className?: string;
  size?: "default" | "sm";
}) {
  const s = STATUS_STYLES[status];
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
      {status}
    </span>
  );
}
