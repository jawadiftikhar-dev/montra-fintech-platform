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
  return (
    <span
      aria-hidden
      className={cn(
        "avatar",
        `avatar--${size}`,
        tone !== "neutral" && `avatar--${tone}`,
        className,
      )}
    >
      {initials(name)}
    </span>
  );
}
