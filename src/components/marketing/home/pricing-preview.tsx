import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { plans } from "@/data/pricing";
import { buttonStyles } from "@/components/ui/button";
import { SectionIntro } from "../section-intro";
import { cn } from "@/lib/utils";

export function PricingPreview() {
  return (
    <section className="section">
      <div className="shell">
        <SectionIntro
          title="Priced like a tool, not a habit."
          description="A free plan that stays useful, a Pro plan for people running their own money, and Business when a team spends together."
          action={
            <Link
              href="/pricing"
              className="link-underline inline-flex w-fit items-center gap-1.5 text-sm font-medium text-ink"
            >
              Compare all plans
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          }
        />

        <div className="mt-10 overflow-hidden rounded-lg border border-line bg-surface md:mt-14">
          <div className="grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={cn(
                  "relative flex flex-col p-6 md:p-7",
                  plan.featured && "bg-raised/30",
                )}
              >
                {plan.featured && (
                  <span className="absolute inset-x-0 top-0 h-0.5 bg-accent" />
                )}
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-base font-semibold tracking-tight">
                    {plan.name}
                  </h3>
                  {plan.featured && (
                    <span className="rounded-pill bg-accent/15 px-2 py-0.5 text-[0.5625rem] font-semibold uppercase tracking-[0.1em] text-accent-text">
                      Popular
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-muted">{plan.tagline}</p>
                <p className="mt-5 flex items-baseline gap-1">
                  <span className="font-display text-3xl font-semibold tracking-[-0.04em] tabular">
                    ${plan.monthly}
                  </span>
                  <span className="text-xs text-muted">/ month</span>
                </p>
                <ul className="mt-5 flex-1 space-y-2">
                  {plan.features.slice(0, 4).map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-[0.8125rem] text-ink/75"
                    >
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
                    className: "mt-6 w-full",
                  })}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
