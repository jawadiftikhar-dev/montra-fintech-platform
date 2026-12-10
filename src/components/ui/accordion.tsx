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
    <div
      className={cn(
        "accordion",
        variant === "plain" && "accordion--plain",
        className,
      )}
    >
      {items.map((item) => {
        const expanded = open === item.id;
        return (
          <div key={item.id} className="accordion__item">
            <h3>
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={`accordion-panel-${item.id}`}
                id={`accordion-trigger-${item.id}`}
                onClick={() => setOpen(expanded ? null : item.id)}
                className="accordion__trigger"
              >
                <span className="accordion__title">{item.question}</span>
                <span aria-hidden className="accordion__icon">
                  <Plus size={14} />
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
                  className="accordion__panel"
                >
                  <div className="accordion__inner">{item.answer}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
