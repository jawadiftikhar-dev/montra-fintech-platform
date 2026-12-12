import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { plans } from "@/data/pricing";
import { buttonStyles } from "@/components/ui/button";
import { SectionIntro } from "../section-intro";

export function PricingPreview() {
  return (
    <section className="section home-pricing">
      <div className="shell">
        <SectionIntro
          title="Priced like a tool, not a habit."
          description="A free plan that stays useful, a Pro plan for people running their own money, and Business when a team spends together."
          action={
            <Link href="/pricing" className="home-link home-pricing__action">
              Compare all plans
              <ArrowRight className="home-icon home-icon--sm" aria-hidden />
            </Link>
          }
        />

        <div className="home-pricing__frame">
          <div className="home-pricing__grid">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={
                  plan.featured
                    ? "home-pricing__plan home-pricing__plan--featured"
                    : "home-pricing__plan"
                }
              >
                {plan.featured && (
                  <span className="home-pricing__flag" />
                )}
                <div className="home-pricing__head">
                  <h3 className="home-pricing__name">
                    {plan.name}
                  </h3>
                  {plan.featured && (
                    <span className="home-pricing__badge">
                      Popular
                    </span>
                  )}
                </div>
                <p className="home-pricing__tagline">{plan.tagline}</p>
                <p className="home-pricing__price">
                  <span className="home-pricing__amount tabular">
                    Rs {plan.monthly.toLocaleString("en-US")}
                  </span>
                  <span className="home-pricing__unit">/ month</span>
                </p>
                <ul className="home-pricing__features">
                  {plan.features.slice(0, 4).map((feature) => (
                    <li
                      key={feature}
                      className="home-pricing__feature"
                    >
                      <Check className="home-icon home-icon--sm home-pricing__feature-icon" aria-hidden />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href={plan.href}
                  className={buttonStyles({
                    variant: plan.featured ? "accent" : "outline",
                    size: "md",
                    className: "home-pricing__cta",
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
