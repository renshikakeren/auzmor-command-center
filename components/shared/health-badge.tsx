import { cn } from "@/lib/utils";
import { HEALTH_STYLES, type Health } from "@/lib/constants";

export function HealthBadge({
  health,
  size = "default",
  showLabel = true,
  pulse = true,
  className,
}: {
  health: Health;
  size?: "default" | "sm";
  showLabel?: boolean;
  pulse?: boolean;
  className?: string;
}) {
  const s = HEALTH_STYLES[health];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border font-medium",
        s.bg,
        s.border,
        s.text,
        size === "sm" ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-0.5 text-xs",
        className
      )}
    >
      <span className="relative flex h-2 w-2">
        {pulse && (
          <span
            className={cn(
              "absolute inline-flex h-full w-full animate-ping rounded-full opacity-60",
              s.dot
            )}
          />
        )}
        <span
          className={cn("relative inline-flex h-2 w-2 rounded-full", s.dot)}
        />
      </span>
      {showLabel && s.label}
    </span>
  );
}
