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
  Income: { icon: ArrowDownLeft, tone: "dash-cat--positive" },
  Groceries: { icon: ShoppingBasket, tone: "dash-cat--chart1" },
  Dining: { icon: UtensilsCrossed, tone: "dash-cat--chart6" },
  Transport: { icon: Car, tone: "dash-cat--chart3" },
  Subscriptions: { icon: Repeat, tone: "dash-cat--chart5" },
  Shopping: { icon: ShoppingBag, tone: "dash-cat--chart4" },
  Housing: { icon: House, tone: "dash-cat--chart3" },
  Utilities: { icon: Zap, tone: "dash-cat--chart4" },
  Health: { icon: HeartPulse, tone: "dash-cat--negative" },
  Travel: { icon: Plane, tone: "dash-cat--chart2" },
  Transfer: { icon: ArrowLeftRight, tone: "dash-cat--raised" },
  Software: { icon: Code2, tone: "dash-cat--chart5" },
  Interest: { icon: Percent, tone: "dash-cat--positive" },
  Refund: { icon: RotateCcw, tone: "dash-cat--positive" },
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
    tone: "dash-cat--muted",
  };
  const Icon = entry.icon;
  const sizes = {
    sm: "dash-cat--sm",
    md: "dash-cat--md",
    lg: "dash-cat--lg",
  };
  return (
    <span
      className={cn("dash-cat", entry.tone, sizes[size], className)}
      aria-hidden
    >
      <Icon />
    </span>
  );
}
