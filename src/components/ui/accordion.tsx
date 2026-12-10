"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export type AccordionEntry = {
  id: string;
  question: string;
  answer: ReactNode;
};

export function Accordion({
  items,
  className,
  defaultOpen,
  variant = "default",
}: {
  items: AccordionEntry[];
  className?: string;
  defaultOpen?: string;
  variant?: "default" | "plain";
}) {
  const [open, setOpen] = useState<string | null>(defaultOpen ?? null);

  return (
    <div className={cn("divide-y divide-line", className)}>
      {items.map((item) => {
        const expanded = open === item.id;
        return (
          <div key={item.id} className={variant === "default" ? "py-1" : ""}>
            <h3>
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={`accordion-panel-${item.id}`}
                id={`accordion-trigger-${item.id}`}
                onClick={() => setOpen(expanded ? null : item.id)}
                className="group flex w-full items-center justify-between gap-6 py-5 text-left"
              >
                <span
                  className={cn(
                    "font-display text-[0.9375rem] font-semibold tracking-tight transition-colors md:text-base",
                    expanded ? "text-ink" : "text-ink/90 group-hover:text-ink",
                  )}
                >
                  {item.question}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-[background-color,border-color,transform] duration-300",
                    expanded
                      ? "rotate-45 border-accent bg-accent text-accent-ink"
                      : "border-line text-muted group-hover:border-ink/30",
                  )}
                >
                  <Plus className="h-3.5 w-3.5" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  id={`accordion-panel-${item.id}`}
                  role="region"
                  aria-labelledby={`accordion-trigger-${item.id}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="max-w-prose pb-6 pr-10 text-sm leading-relaxed text-muted">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
