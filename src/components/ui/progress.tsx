import { cn, clamp } from "@/lib/utils";

export function Progress({
  value,
  max = 100,
  label,
  tone = "accent",
  className,
  barClassName,
}: {
  value: number;
  max?: number;
  label: string;
  tone?: "accent" | "positive" | "negative" | "warning" | "ink";
  className?: string;
  barClassName?: string;
}) {
  const pct = clamp((value / max) * 100, 0, 100);
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={Math.round(Math.min(value, max))}
      aria-valuemin={0}
      aria-valuemax={max}
      className={cn("progress", tone !== "accent" && `progress--${tone}`, className)}
    >
      <div
        className={cn("progress__bar", barClassName)}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
