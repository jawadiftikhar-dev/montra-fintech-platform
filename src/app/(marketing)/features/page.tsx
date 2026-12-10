import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { features } from "@/data/features";
import { FeatureIcon } from "@/components/marketing/feature-icon";
import { FeatureDemo } from "@/components/marketing/feature-demo";
import { FeaturesIndexNav } from "@/components/marketing/features-index-nav";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Smart money management, expense tracking, instant transfers, cards, financial analytics, budgets, automated insight and multi-account management in one MONTRA workspace.",
  alternates: { canonical: "/features" },
};

export default function FeaturesPage() {
  return (
    <>
      <section className="feat-hero">
        <div aria-hidden className="feat-hero__decor">
          <div className="feat-hero__grid" />
          <div className="feat-hero__glow" />
        </div>
        <div className="shell">
          <div className="feat-hero__eyebrow">
            <span className="feat-hero__dot" aria-hidden />
            Product
          </div>
          <div className="feat-hero__layout">
            <h1 className="feat-hero__title display-lg">
              Eight features.
              <br />
              One clear picture.
            </h1>
            <p className="feat-hero__desc">
              Everything here exists to reduce a decision: fewer places to
              look, fewer numbers to reconcile, fewer surprises at the end of
              the month.
            </p>
          </div>
        </div>
      </section>

      <section className="feat-index">
        <div className="shell">
          <div className="feat-index__layout">
            <aside className="feat-index__aside">
              <FeaturesIndexNav
                items={features.map((feature) => ({
                  slug: feature.slug,
                  name: feature.name,
                  category: feature.category,
                }))}
              />
            </aside>

            <div className="feat-index__main">
              {features.map((feature, index) => (
                <article
                  key={feature.slug}
                  id={feature.slug}
                  className={cn(
                    "feat-entry",
                    index % 2 === 1 && "feat-entry--flip",
                  )}
                >
                  <div className="feat-entry__grid">
                    <Reveal className="feat-entry__copy">
                      <div className="feat-entry__inner">
                        <div className="feat-entry__meta">
                          <span className="feat-entry__icon">
                            <FeatureIcon name={feature.icon} className="feat-entry__icon-svg" />
                          </span>
                          <span className="feat-entry__kicker">
                            {feature.category} · {String(index + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <h2 className="feat-entry__title">{feature.name}</h2>
                        <p className="feat-entry__tagline">{feature.tagline}</p>
                        <p className="feat-entry__short">{feature.short}</p>
                        <ul className="feat-entry__benefits">
                          {feature.benefits.slice(0, 2).map((benefit) => (
                            <li key={benefit.title} className="feat-entry__benefit">
                              <span className="feat-entry__benefit-dot" aria-hidden />
                              <span>
                                <span className="feat-entry__benefit-title">{benefit.title}.</span>{" "}
                                {benefit.body}
                              </span>
                            </li>
                          ))}
                        </ul>
                        <Link
                          href={`/features/${feature.slug}`}
                          className="feat-entry__link"
                        >
                          <span className="feat-entry__link-label">Explore {feature.name.toLowerCase()}</span>
                          <ArrowRight className="feat-entry__arrow" aria-hidden />
                        </Link>
                      </div>
                    </Reveal>

                    <Reveal delay={0.08} className="feat-entry__visual">
                      <div className="feat-entry__demo">
                        <div aria-hidden className="feat-entry__dots" />
                        <FeatureDemo variant={feature.demo} />
                      </div>
                    </Reveal>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="feat-cta">
        <div className="shell">
          <div className="feat-cta__panel">
            <div className="feat-cta__copy">
              <h2 className="feat-cta__title">
                The fastest way to understand it is to use it.
              </h2>
              <p className="feat-cta__desc">
                The dashboard demo is fully interactive, with realistic sample
                data and no sign-up.
              </p>
            </div>
            <div className="feat-cta__actions">
              <Link
                href="/dashboard"
                className="feat-cta__btn feat-cta__btn--solid"
              >
                Open dashboard
                <ArrowUpRight className="feat-cta__btn-icon" aria-hidden />
              </Link>
              <Link
                href="/pricing"
                className="feat-cta__btn feat-cta__btn--ghost"
              >
                See pricing
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
