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
  const tones = {
    accent: "bg-accent",
    positive: "bg-positive",
    negative: "bg-negative",
    warning: "bg-warning",
    ink: "bg-ink",
  };
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={Math.round(Math.min(value, max))}
      aria-valuemin={0}
      aria-valuemax={max}
      className={cn("h-1.5 w-full overflow-hidden rounded-full bg-raised", className)}
    >
      <div
        className={cn(
          "h-full rounded-full transition-[width] duration-700 ease-out",
          tones[tone],
          barClassName,
        )}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
