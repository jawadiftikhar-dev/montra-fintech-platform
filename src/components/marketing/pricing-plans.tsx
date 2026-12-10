"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { plans } from "@/data/pricing";
import { buttonStyles } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PricingPlans() {
  const [yearly, setYearly] = useState(false);
  const options = [
    { id: "monthly", label: "Monthly" },
    { id: "yearly", label: "Yearly" },
  ];

  return (
    <div>
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div
          role="group"
          aria-label="Billing period"
          className="relative inline-flex items-center rounded-pill border border-line bg-raised/60 p-1"
        >
          {options.map((option) => {
            const active = (option.id === "yearly") === yearly;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={active}
                onClick={() => setYearly(option.id === "yearly")}
                className={cn(
                  "relative rounded-pill px-4 py-1.5 text-[0.8125rem] font-medium transition-colors",
                  active ? "text-ink" : "text-muted hover:text-ink",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="billing-pill"
                    className="absolute inset-0 rounded-pill bg-surface shadow-sm ring-1 ring-line/70"
                    transition={{ type: "spring", stiffness: 420, damping: 38 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {option.label}
                  {option.id === "yearly" && (
                    <span className="rounded-full bg-accent/20 px-1.5 py-0.5 text-[0.5625rem] font-semibold text-accent-text">
                      −25%
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>
        <p className="text-xs text-muted">
          All prices in USD. Cancel at any time.
        </p>
      </div>

      <div className="mt-8 grid items-stretch gap-3 md:mt-10 md:grid-cols-3">
        {plans.map((plan) => {
          const price = yearly ? plan.yearlyMonthly : plan.monthly;
          return (
            <article
              key={plan.id}
              className={cn(
                "relative flex flex-col overflow-hidden rounded-xl border bg-surface p-6 md:p-7",
                plan.featured
                  ? "border-accent/60 shadow-lift md:-mt-3 md:mb-3"
                  : "border-line",
              )}
            >
              {plan.featured && (
                <>
                  <span className="absolute inset-x-0 top-0 h-0.5 bg-accent" />
                  <span className="absolute right-5 top-5 rounded-pill bg-accent/15 px-2.5 py-1 text-[0.5625rem] font-semibold uppercase tracking-[0.1em] text-accent-text">
                    Most popular
                  </span>
                </>
              )}
              <h2 className="font-display text-lg font-semibold tracking-tight">
                {plan.name}
              </h2>
              <p className="mt-1 text-xs text-muted">{plan.tagline}</p>

              <div className="mt-6 flex h-12 items-baseline gap-1.5 overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={`${plan.id}-${price}`}
                    initial={{ y: 18, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -18, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="font-display text-[2.5rem] font-semibold leading-none tracking-[-0.05em] tabular"
                  >
                    ${price}
                  </motion.span>
                </AnimatePresence>
                <span className="text-xs text-muted">/ month</span>
              </div>
              <p className="mt-1 h-4 text-[0.625rem] text-muted">
                {price === 0
                  ? "Free forever"
                  : yearly
                    ? `Billed $${price * 12} yearly`
                    : "Billed monthly"}
              </p>

              <ul className="mt-6 flex-1 space-y-2.5 border-t border-line pt-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-[0.8125rem] text-ink/80">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-text" aria-hidden />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href={plan.href}
                className={buttonStyles({
                  variant: plan.featured ? "accent" : "outline",
                  size: "md",
                  className: "mt-7 w-full",
                })}
              >
                {plan.cta}
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}
