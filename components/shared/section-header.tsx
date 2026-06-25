import { cn } from "@/lib/utils";

export function SectionHeader({
  title,
  description,
  action,
  className,
  eyebrow,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
  eyebrow?: string;
}) {
  return (
    <div className={cn("flex items-end justify-between gap-4", className)}>
      <div className="space-y-1">
        {eyebrow && (
          <div className="text-[10px] font-medium uppercase tracking-[0.18em] text-emerald-400/80">
            {eyebrow}
          </div>
        )}
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-50">
          {title}
        </h1>
        {description && (
          <p className="text-sm text-zinc-500 max-w-2xl">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
