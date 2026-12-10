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
        "tabs",
        variant === "underline" && "tabs--underline",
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
            className="tab"
          >
            {active && (
              <motion.span
                layoutId={`tab-indicator-${id}`}
                className="tab__indicator"
                transition={{ type: "spring", stiffness: 500, damping: 40 }}
              />
            )}
            <span className="tab__label">
              {tab.label}
              {tab.count !== undefined && (
                <span className="tab__count">{tab.count}</span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
