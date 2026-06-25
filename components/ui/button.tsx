import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-white text-zinc-950 hover:bg-zinc-100 shadow-sm active:scale-[0.98]",
        primary:
          "bg-emerald-500 text-white hover:bg-emerald-600 active:scale-[0.98]",
        secondary:
          "bg-white/[0.04] text-zinc-200 border border-white/[0.06] hover:bg-white/[0.06] hover:border-white/10 active:scale-[0.98]",
        ghost:
          "text-zinc-300 hover:bg-white/[0.04] hover:text-zinc-50",
        outline:
          "border border-white/[0.08] bg-transparent text-zinc-200 hover:bg-white/[0.04] hover:border-white/15",
        destructive:
          "bg-rose-500/90 text-white hover:bg-rose-500 shadow-sm active:scale-[0.98]",
        link: "text-emerald-400 underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 px-3 text-xs",
        lg: "h-10 px-6 text-sm",
        xl: "h-11 px-7 text-sm",
        icon: "h-9 w-9",
        "icon-sm": "h-8 w-8",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
