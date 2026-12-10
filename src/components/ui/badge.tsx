import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

type BadgeVariant =
  | "neutral"
  | "accent"
  | "positive"
  | "negative"
  | "warning"
  | "outline";

const variants: Record<BadgeVariant, string> = {
  neutral: "bg-raised text-ink/80",
  accent: "bg-accent/15 text-accent-text",
  positive: "bg-positive/[0.12] text-positive",
  negative: "bg-negative/[0.12] text-negative",
  warning: "bg-warning/[0.12] text-warning",
  outline: "border border-line text-muted",
};

export function Badge({
  className,
  variant = "neutral",
  dot,
  children,
  ...props
}: HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant;
  dot?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill px-2.5 py-1 text-[0.6875rem] font-semibold tracking-[0.01em]",
        variants[variant],
        className,
      )}
      {...props}
    >
      {dot && (
        <span
          aria-hidden
          className="h-1.5 w-1.5 rounded-full bg-current"
        />
      )}
      {children}
    </span>
  );
}
