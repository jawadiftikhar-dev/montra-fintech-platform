"use client";

import { useId } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export type TabItem = {
  id: string;
  label: string;
  count?: number;
};

export function Tabs({
  tabs,
  value,
  onChange,
  variant = "pill",
  className,
  ariaLabel = "Tabs",
}: {
  tabs: TabItem[];
  value: string;
  onChange: (id: string) => void;
  variant?: "pill" | "underline";
  className?: string;
  ariaLabel?: string;
}) {
  const id = useId();
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn(
        variant === "pill"
          ? "inline-flex items-center gap-1 rounded-pill border border-line bg-raised/60 p-1"
          : "flex items-center gap-6 overflow-x-auto border-b border-line no-scrollbar",
        className,
      )}
    >
      {tabs.map((tab) => {
        const active = tab.id === value;
        return (
          <button
            key={tab.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(tab.id)}
            className={cn(
              "relative whitespace-nowrap rounded-pill font-medium transition-colors duration-200",
              variant === "pill"
                ? "px-3.5 py-1.5 text-[0.8125rem]"
                : "rounded-none pb-3 text-sm",
              active
                ? variant === "pill"
                  ? "text-ink"
                  : "text-ink"
                : "text-muted hover:text-ink",
            )}
          >
            {variant === "underline" && active && (
              <motion.span
                layoutId={`tab-underline-${id}`}
                className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-accent"
                transition={{ type: "spring", stiffness: 500, damping: 40 }}
              />
            )}
            {variant === "pill" && active && (
              <motion.span
                layoutId={`tab-pill-${id}`}
                className="absolute inset-0 rounded-pill bg-surface shadow-sm ring-1 ring-line/70"
                transition={{ type: "spring", stiffness: 500, damping: 40 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              {tab.label}
              {tab.count !== undefined && (
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[0.625rem] font-semibold tabular",
                    active ? "bg-accent/15 text-ink" : "bg-raised text-muted",
                  )}
                >
                  {tab.count}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
