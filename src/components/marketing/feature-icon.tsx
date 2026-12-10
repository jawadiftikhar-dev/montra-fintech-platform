import {
  ChartLine,
  CreditCard,
  Layers,
  ReceiptText,
  Send,
  Sparkles,
  Target,
  Wallet,
} from "lucide-react";
import type { FeatureIcon as FeatureIconName } from "@/data/features";

const map = {
  wallet: Wallet,
  receipt: ReceiptText,
  send: Send,
  card: CreditCard,
  chart: ChartLine,
  target: Target,
  sparkles: Sparkles,
  layers: Layers,
} as const;

export function FeatureIcon({
  name,
  className,
}: {
  name: FeatureIconName;
  className?: string;
}) {
  const Icon = map[name] ?? Wallet;
  return <Icon className={className} aria-hidden />;
}
