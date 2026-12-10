import {
  ArrowDownLeft,
  ArrowLeftRight,
  Car,
  CircleDollarSign,
  Code2,
  HeartPulse,
  House,
  Percent,
  Plane,
  Repeat,
  RotateCcw,
  ShoppingBag,
  ShoppingBasket,
  UtensilsCrossed,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const map: Record<string, { icon: LucideIcon; tone: string }> = {
  Income: { icon: ArrowDownLeft, tone: "bg-positive/[0.12] text-ink" },
  Groceries: { icon: ShoppingBasket, tone: "bg-chart1/20 text-ink" },
  Dining: { icon: UtensilsCrossed, tone: "bg-chart6/20 text-ink" },
  Transport: { icon: Car, tone: "bg-chart3/20 text-ink" },
  Subscriptions: { icon: Repeat, tone: "bg-chart5/20 text-ink" },
  Shopping: { icon: ShoppingBag, tone: "bg-chart4/20 text-ink" },
  Housing: { icon: House, tone: "bg-chart3/20 text-ink" },
  Utilities: { icon: Zap, tone: "bg-chart4/20 text-ink" },
  Health: { icon: HeartPulse, tone: "bg-negative/[0.12] text-ink" },
  Travel: { icon: Plane, tone: "bg-chart2/20 text-ink" },
  Transfer: { icon: ArrowLeftRight, tone: "bg-raised text-ink" },
  Software: { icon: Code2, tone: "bg-chart5/20 text-ink" },
  Interest: { icon: Percent, tone: "bg-positive/[0.12] text-ink" },
  Refund: { icon: RotateCcw, tone: "bg-positive/[0.12] text-ink" },
};

export function CategoryIcon({
  category,
  size = "md",
  className,
}: {
  category: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const entry = map[category] ?? {
    icon: CircleDollarSign,
    tone: "bg-raised text-muted",
  };
  const Icon = entry.icon;
  const sizes = {
    sm: "h-7 w-7 [&_svg]:h-3 [&_svg]:w-3",
    md: "h-9 w-9 [&_svg]:h-4 [&_svg]:w-4",
    lg: "h-11 w-11 [&_svg]:h-5 [&_svg]:w-5",
  };
  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full",
        entry.tone,
        sizes[size],
        className,
      )}
      aria-hidden
    >
      <Icon />
    </span>
  );
}
