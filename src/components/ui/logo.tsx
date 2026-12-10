import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({
  className,
  tone = "accent",
}: {
  className?: string;
  tone?: "accent" | "ink";
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden
      className={cn("h-8 w-8", className)}
      fill="none"
    >
      <rect
        width="32"
        height="32"
        rx="9"
        className={tone === "accent" ? "fill-accent" : "fill-ink"}
      />
      <path
        d="M9 22V11.5L16 18l7-6.5V22"
        className={tone === "accent" ? "stroke-accent-ink" : "stroke-accent"}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({
  className,
  markClassName,
  tone = "accent",
  href = "/",
}: {
  className?: string;
  markClassName?: string;
  tone?: "accent" | "ink";
  href?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-sm text-ink",
        className,
      )}
      aria-label="MONTRA home"
    >
      <LogoMark
        tone={tone}
        className={cn(
          "transition-transform duration-300 ease-out group-hover:-rotate-6",
          markClassName,
        )}
      />
      <span className="font-display text-[1.0625rem] font-extrabold tracking-[-0.045em]">
        MONTRA
      </span>
    </Link>
  );
}
