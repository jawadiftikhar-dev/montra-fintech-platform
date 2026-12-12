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
    <div className="price-plans">
      <div className="price-plans__bar">
        <div
          role="group"
          aria-label="Billing period"
          className="price-plans__toggle"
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
                  "price-plans__option",
                  active ? "is-active" : "",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="billing-pill"
                    className="price-plans__pill"
                    transition={{ type: "spring", stiffness: 420, damping: 38 }}
                  />
                )}
                <span className="price-plans__option-label">
                  {option.label}
                  {option.id === "yearly" && (
                    <span className="price-plans__discount">
                      −25%
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>
        <p className="price-plans__note">
          All prices in PKR. Cancel at any time.
        </p>
      </div>

      <div className="price-plans__grid">
        {plans.map((plan) => {
          const price = yearly ? plan.yearlyMonthly : plan.monthly;
          return (
            <article
              key={plan.id}
              className={cn(
                "price-plan",
                plan.featured ? "price-plan--featured" : "",
              )}
            >
              {plan.featured && (
                <>
                  <span className="price-plan__rule" />
                  <span className="price-plan__flag">
                    Most popular
                  </span>
                </>
              )}
              <h2 className="price-plan__name">
                {plan.name}
              </h2>
              <p className="price-plan__tagline">{plan.tagline}</p>

              <div className="price-plan__price-row">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={`${plan.id}-${price}`}
                    initial={{ y: 18, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -18, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="price-plan__price"
                  >
                    Rs {price.toLocaleString("en-US")}
                  </motion.span>
                </AnimatePresence>
                <span className="price-plan__period">/ month</span>
              </div>
              <p className="price-plan__billing">
                {price === 0
                  ? "Free forever"
                  : yearly
                    ? `Billed Rs ${(price * 12).toLocaleString("en-US")} yearly`
                    : "Billed monthly"}
              </p>

              <ul className="price-plan__features">
                {plan.features.map((feature) => (
                  <li key={feature} className="price-plan__feature">
                    <Check className="price-plan__check" aria-hidden />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href={plan.href}
                className={buttonStyles({
                  variant: plan.featured ? "accent" : "outline",
                  size: "md",
                  className: "price-plan__cta",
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
