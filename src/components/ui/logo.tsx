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
      className={cn("logo__mark", tone === "ink" && "logo__mark--ink", className)}
      fill="none"
    >
      <rect width="32" height="32" rx="9" className="logo__mark-tile" />
      <path
        d="M9 22V11.5L16 18l7-6.5V22"
        className="logo__mark-path"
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
    <Link href={href} className={cn("logo", className)} aria-label="MONTRA home">
      <LogoMark tone={tone} className={markClassName} />
      <span className="logo__word">MONTRA</span>
    </Link>
  );
}
