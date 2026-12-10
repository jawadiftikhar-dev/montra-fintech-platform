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
      <section className="relative overflow-hidden pb-12 pt-32 sm:pt-36 lg:pt-40">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="ledger-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black_20%,transparent_75%)]" />
          <div className="absolute -right-32 top-8 h-[24rem] w-[24rem] rounded-full bg-accent/[0.08] blur-[100px]" />
        </div>
        <div className="shell">
          <div className="flex items-center gap-3 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            Product
          </div>
          <div className="mt-6 grid gap-8 md:grid-cols-12 md:items-end">
            <h1 className="text-display-lg md:col-span-8 md:text-display-xl">
              Eight features.
              <br />
              One clear picture.
            </h1>
            <p className="text-[0.9375rem] leading-relaxed text-muted md:col-span-4 md:pb-2">
              Everything here exists to reduce a decision: fewer places to
              look, fewer numbers to reconcile, fewer surprises at the end of
              the month.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="shell">
          <div className="grid gap-10 border-t border-line pt-10 lg:grid-cols-12 lg:gap-12">
            <aside className="lg:col-span-3">
              <FeaturesIndexNav
                items={features.map((feature) => ({
                  slug: feature.slug,
                  name: feature.name,
                  category: feature.category,
                }))}
              />
            </aside>

            <div className="lg:col-span-9">
              {features.map((feature, index) => (
                <article
                  key={feature.slug}
                  id={feature.slug}
                  className={cn(
                    "scroll-mt-28 border-t border-line py-10 first:border-t-0 first:pt-0 md:py-14",
                  )}
                >
                  <div className="grid items-center gap-8 lg:grid-cols-12">
                    <Reveal
                      className={cn(
                        "lg:col-span-6",
                        index % 2 === 1 ? "lg:order-2 lg:col-start-7" : "",
                      )}
                    >
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink">
                            <FeatureIcon name={feature.icon} className="h-4 w-4" />
                          </span>
                          <span className="text-[0.625rem] font-medium uppercase tracking-[0.14em] text-muted">
                            {feature.category} · {String(index + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <h2 className="mt-5 font-display text-2xl font-semibold leading-[1.1] tracking-[-0.03em] md:text-[1.75rem]">
                          {feature.name}
                        </h2>
                        <p className="mt-1 font-display text-sm font-medium text-accent-text">
                          {feature.tagline}
                        </p>
                        <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
                          {feature.short}
                        </p>
                        <ul className="mt-5 space-y-1.5">
                          {feature.benefits.slice(0, 2).map((benefit) => (
                            <li
                              key={benefit.title}
                              className="flex items-start gap-2 text-[0.8125rem] text-ink/75"
                            >
                              <span className="mt-[0.4rem] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                              <span>
                                <span className="font-medium text-ink">{benefit.title}.</span>{" "}
                                {benefit.body}
                              </span>
                            </li>
                          ))}
                        </ul>
                        <Link
                          href={`/features/${feature.slug}`}
                          className="group mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink"
                        >
                          <span className="link-underline">Explore {feature.name.toLowerCase()}</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
                        </Link>
                      </div>
                    </Reveal>

                    <Reveal
                      delay={0.08}
                      className={cn(
                        "lg:col-span-5",
                        index % 2 === 1
                          ? "lg:order-1 lg:col-start-1"
                          : "lg:col-start-8",
                      )}
                    >
                      <div className="relative">
                        <div
                          aria-hidden
                          className="dot-grid absolute -inset-4 -z-10 rounded-xl opacity-50"
                        />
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

      <section className="pb-16 md:pb-24">
        <div className="shell">
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl bg-accent p-8 text-accent-ink md:flex-row md:items-center md:p-10">
            <div>
              <h2 className="font-display text-xl font-semibold tracking-tight md:text-2xl">
                The fastest way to understand it is to use it.
              </h2>
              <p className="mt-1.5 max-w-md text-sm text-accent-ink/85">
                The dashboard demo is fully interactive, with realistic sample
                data and no sign-up.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/dashboard"
                className="inline-flex h-11 items-center gap-2 rounded-pill bg-accent-ink px-5 text-sm font-medium text-accent transition-opacity hover:opacity-90"
              >
                Open dashboard
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex h-11 items-center gap-2 rounded-pill border border-accent-ink/25 px-5 text-sm font-medium text-accent-ink transition-colors hover:border-accent-ink/50 hover:bg-accent-ink/5"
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
