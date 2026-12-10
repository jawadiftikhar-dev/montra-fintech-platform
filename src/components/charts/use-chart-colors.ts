"use client";

import { useTheme } from "@/components/providers/theme-provider";
import { brand } from "@/lib/brand";

export function useChartColors() {
  const { resolvedTheme } = useTheme();
  return brand[resolvedTheme];
}
