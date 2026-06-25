import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { initials } from "@/lib/format";
import { cn } from "@/lib/utils";

const GRADIENTS = [
  "from-emerald-500/40 to-emerald-700/60",
  "from-blue-500/40 to-blue-700/60",
  "from-purple-500/40 to-purple-700/60",
  "from-amber-500/40 to-amber-700/60",
  "from-rose-500/40 to-rose-700/60",
  "from-cyan-500/40 to-cyan-700/60",
  "from-fuchsia-500/40 to-fuchsia-700/60",
  "from-lime-500/40 to-lime-700/60",
];

function hashIdx(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h % GRADIENTS.length;
}

export function MemberAvatar({
  name,
  src,
  size = "default",
  className,
}: {
  name: string;
  src?: string | null;
  size?: "xs" | "sm" | "default" | "lg";
  className?: string;
}) {
  const gradient = GRADIENTS[hashIdx(name)];
  const sizeClass = {
    xs: "h-5 w-5 text-[8px]",
    sm: "h-6 w-6 text-[9px]",
    default: "h-8 w-8 text-[10px]",
    lg: "h-10 w-10 text-xs",
  }[size];

  return (
    <Avatar
      className={cn(sizeClass, "ring-2 ring-black/30 shrink-0", className)}
    >
      {src && <AvatarImage src={src} alt={name} />}
      <AvatarFallback
        className={cn("bg-gradient-to-br text-white font-semibold", gradient)}
      >
        {initials(name)}
      </AvatarFallback>
    </Avatar>
  );
}

export function MemberAvatarStack({
  members,
  max = 4,
  size = "sm",
}: {
  members: { name: string; avatar_url?: string | null }[];
  max?: number;
  size?: "xs" | "sm" | "default";
}) {
  const visible = members.slice(0, max);
  const overflow = members.length - visible.length;
  return (
    <div className="flex -space-x-1.5">
      {visible.map((m, i) => (
        <MemberAvatar
          key={i}
          name={m.name}
          src={m.avatar_url}
          size={size}
          className="ring-2 ring-zinc-950"
        />
      ))}
      {overflow > 0 && (
        <span
          className={cn(
            "inline-flex items-center justify-center rounded-full bg-zinc-800 ring-2 ring-zinc-950 text-zinc-300 font-medium",
            size === "xs" && "h-5 w-5 text-[8px]",
            size === "sm" && "h-6 w-6 text-[9px]",
            size === "default" && "h-8 w-8 text-[10px]"
          )}
        >
          +{overflow}
        </span>
      )}
    </div>
  );
}
