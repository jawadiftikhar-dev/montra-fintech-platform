import { cn, initials } from "@/lib/utils";

export function Avatar({
  name,
  className,
  size = "md",
  tone = "neutral",
}: {
  name: string;
  className?: string;
  size?: "xs" | "sm" | "md" | "lg";
  tone?: "neutral" | "accent" | "inverse";
}) {
  const sizes = {
    xs: "h-6 w-6 text-[0.5625rem]",
    sm: "h-8 w-8 text-[0.625rem]",
    md: "h-10 w-10 text-xs",
    lg: "h-14 w-14 text-sm",
  };
  const tones = {
    neutral: "bg-raised text-ink border-line",
    accent: "bg-accent text-accent-ink border-transparent",
    inverse: "bg-ink text-bg border-transparent",
  };
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full border font-display font-bold tracking-wide",
        sizes[size],
        tones[tone],
        className,
      )}
    >
      {initials(name)}
    </span>
  );
}
