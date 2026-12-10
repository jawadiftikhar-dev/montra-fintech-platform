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
  neutral: "",
  accent: "badge--accent",
  positive: "badge--positive",
  negative: "badge--negative",
  warning: "badge--warning",
  outline: "badge--outline",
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
    <span className={cn("badge", variants[variant], className)} {...props}>
      {dot && <span aria-hidden className="badge__dot" />}
      {children}
    </span>
  );
}
