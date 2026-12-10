import { Snowflake, Wifi } from "lucide-react";
import type { MontraCard } from "@/data/cards";
import { cn } from "@/lib/utils";

const tones = {
  obsidian: {
    shell: "bg-ink text-bg",
    subtle: "text-bg/70",
    ring: "border-bg/10",
    accentRing: "border-accent/30",
    chip: "bg-bg/15",
  },
  lime: {
    shell: "bg-accent text-accent-ink",
    subtle: "text-accent-ink/80",
    ring: "border-accent-ink/15",
    accentRing: "border-accent-ink/30",
    chip: "bg-accent-ink/10",
  },
  frost: {
    shell: "border border-line bg-raised text-ink",
    subtle: "text-muted",
    ring: "border-line",
    accentRing: "border-accent/30",
    chip: "bg-surface",
  },
} as const;

export function BankCard({
  card,
  frozen = false,
  compact = false,
  className,
}: {
  card: MontraCard;
  frozen?: boolean;
  compact?: boolean;
  className?: string;
}) {
  const tone = tones[card.tone];

  return (
    <div
      className={cn(
        "relative aspect-[1.586] w-full overflow-hidden rounded-lg shadow-lift",
        tone.shell,
        compact ? "p-4" : "p-5 md:p-6",
        className,
      )}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className={cn("absolute -right-16 -top-20 h-52 w-52 rounded-full border", tone.ring)} />
        <div className={cn("absolute -right-6 -top-10 h-36 w-36 rounded-full border", tone.ring)} />
        <div className={cn("absolute -right-2 top-6 h-20 w-20 rounded-full border", tone.accentRing)} />
      </div>

      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-start justify-between">
          <span className={cn("font-display font-bold tracking-[0.18em]", compact ? "text-[0.625rem]" : "text-xs")}>
            MONTRA
          </span>
          <span className={cn("text-[0.5rem] uppercase tracking-[0.16em]", tone.subtle)}>
            {card.type} · {card.network}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <span
            aria-hidden
            className={cn(
              "relative flex items-center justify-center overflow-hidden rounded-[4px] border border-current/25",
              tone.chip,
              compact ? "h-5 w-7" : "h-6 w-8",
            )}
          >
            <span className="absolute inset-x-1 top-1/2 h-px -translate-y-1/2 bg-current opacity-30" />
            <span className="absolute inset-y-1 left-1/2 w-px -translate-x-1/2 bg-current opacity-30" />
          </span>
          <Wifi className={cn("rotate-90 opacity-50", compact ? "h-3 w-3" : "h-4 w-4")} aria-hidden />
        </div>

        <div>
          <p className={cn("tracking-[0.16em] tabular", compact ? "text-[0.625rem]" : "text-sm")}>
            •••• •••• •••• {card.last4}
          </p>
          <div className="mt-3 flex items-end justify-between gap-3">
            <div className="min-w-0">
              <p className={cn("text-[0.4375rem] uppercase tracking-[0.12em]", tone.subtle)}>
                Card holder
              </p>
              <p className="truncate text-[0.5625rem] font-medium uppercase tracking-[0.08em]">
                {card.holder}
              </p>
            </div>
            <div className="text-right">
              <p className={cn("text-[0.4375rem] uppercase tracking-[0.12em]", tone.subtle)}>
                Expires
              </p>
              <p className="text-[0.5625rem] font-medium tabular">{card.expiry}</p>
            </div>
            <span className="font-display text-[0.625rem] font-bold italic tracking-tight">
              {card.network}
            </span>
          </div>
        </div>
      </div>

      {frozen && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-bg/60 backdrop-blur-[3px]">
          <Snowflake className="h-5 w-5 text-ink" aria-hidden />
          <span className="text-[0.5625rem] font-semibold uppercase tracking-[0.16em] text-ink">
            Frozen
          </span>
        </div>
      )}
    </div>
  );
}
