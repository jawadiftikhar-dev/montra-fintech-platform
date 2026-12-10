import { Snowflake, Wifi } from "lucide-react";
import type { MontraCard } from "@/data/cards";
import { cn } from "@/lib/utils";

const tones = {
  obsidian: "dash-bank-card--obsidian",
  lime: "dash-bank-card--lime",
  frost: "dash-bank-card--frost",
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
        "dash-bank-card",
        tone,
        compact && "dash-bank-card--compact",
        className,
      )}
    >
      <div aria-hidden className="dash-bank-card__rings">
        <div className="dash-bank-card__ring" />
        <div className="dash-bank-card__ring dash-bank-card__ring--mid" />
        <div className="dash-bank-card__ring dash-bank-card__ring--accent" />
      </div>

      <div className="dash-bank-card__inner">
        <div className="dash-bank-card__top">
          <span className="dash-bank-card__brand">MONTRA</span>
          <span className="dash-bank-card__type">
            {card.type} · {card.network}
          </span>
        </div>

        <div className="dash-bank-card__chip-row">
          <span aria-hidden className="dash-bank-card__chip">
            <span className="dash-bank-card__chip-line dash-bank-card__chip-line--h" />
            <span className="dash-bank-card__chip-line dash-bank-card__chip-line--v" />
          </span>
          <Wifi className="dash-bank-card__wifi" aria-hidden />
        </div>

        <div className="dash-bank-card__bottom">
          <p className="dash-bank-card__number tabular">
            •••• •••• •••• {card.last4}
          </p>
          <div className="dash-bank-card__meta">
            <div className="dash-bank-card__meta-block">
              <p className="dash-bank-card__meta-label">Card holder</p>
              <p className="dash-bank-card__meta-value">{card.holder}</p>
            </div>
            <div className="dash-bank-card__meta-block dash-bank-card__meta-block--right">
              <p className="dash-bank-card__meta-label">Expires</p>
              <p className="dash-bank-card__meta-value tabular">{card.expiry}</p>
            </div>
            <span className="dash-bank-card__network">{card.network}</span>
          </div>
        </div>
      </div>

      {frozen && (
        <div className="dash-bank-card__frozen">
          <Snowflake className="dash-bank-card__frozen-icon" aria-hidden />
          <span className="dash-bank-card__frozen-label">Frozen</span>
        </div>
      )}
    </div>
  );
}
