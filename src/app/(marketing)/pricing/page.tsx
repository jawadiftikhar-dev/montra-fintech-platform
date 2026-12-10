import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, Minus } from "lucide-react";
import { comparison } from "@/data/pricing";
import { pricingFaqs } from "@/data/site-content";
import { Accordion } from "@/components/ui/accordion";
import { PricingPlans } from "@/components/marketing/pricing-plans";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "MONTRA pricing: a useful free plan, Pro for people running their own money, and Business for teams. Monthly or yearly, cancel anytime.",
  alternates: { canonical: "/pricing" },
};

function Value({ value }: { value: string | boolean }) {
  if (value === true) {
    return (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-accent/15 text-accent-text">
        <Check className="h-3 w-3" aria-label="Included" />
      </span>
    );
  }
  if (value === false) {
    return <Minus className="h-4 w-4 text-muted/50" aria-label="Not included" />;
  }
  return <span className="text-[0.75rem] text-ink/80">{value}</span>;
}

export default function PricingPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-10 pt-32 sm:pt-36 lg:pt-40">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="ledger-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black_20%,transparent_75%)]" />
          <div className="absolute -right-32 top-10 h-[26rem] w-[26rem] rounded-full bg-accent/[0.08] blur-[100px]" />
        </div>
        <div className="shell">
          <div className="flex items-center gap-3 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            Pricing
          </div>
          <div className="mt-6 grid gap-8 md:grid-cols-12 md:items-end">
            <h1 className="text-display-lg md:col-span-8 md:text-display-xl">
              Pay for clarity,
              <br />
              not for seats you don&apos;t use.
            </h1>
            <p className="text-[0.9375rem] leading-relaxed text-muted md:col-span-4 md:pb-2">
              Three plans with the limits written down. Start free, upgrade
              when the tool has already earned it.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="shell">
          <PricingPlans />
        </div>
      </section>

      <section className="section border-t border-line bg-surface/40">
        <div className="shell">
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <h2 className="text-display-md md:col-span-7">The whole comparison.</h2>
            <p className="text-sm leading-relaxed text-muted md:col-span-4 md:col-start-9">
              No asterisks in the fine print. If something is limited, the limit
              is in this table.
            </p>
          </div>

          <Reveal className="mt-10 overflow-hidden rounded-lg border border-line bg-surface">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <caption className="sr-only">
                  MONTRA plan comparison
                </caption>
                <thead className="sticky top-0 z-10 bg-surface/95 backdrop-blur">
                  <tr className="border-b border-line text-left">
                    <th scope="col" className="px-5 py-4 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted">
                      Feature
                    </th>
                    {["Free", "Pro", "Business"].map((plan) => (
                      <th
                        key={plan}
                        scope="col"
                        className={`w-[16%] px-4 py-4 font-display text-sm font-semibold tracking-tight ${
                          plan === "Pro" ? "bg-accent/[0.04]" : ""
                        }`}
                      >
                        {plan}
                      </th>
                    ))}
                  </tr>
                </thead>
                {comparison.map((group) => (
                  <tbody key={group.group}>
                    <tr>
                      <th
                        colSpan={4}
                        scope="colgroup"
                        className="border-y border-line bg-raised/50 px-5 py-2.5 text-left text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-muted"
                      >
                        {group.group}
                      </th>
                    </tr>
                    {group.rows.map((row) => (
                      <tr key={row.label} className="border-b border-line/70 last:border-0">
                        <th scope="row" className="px-5 py-3.5 text-[0.8125rem] font-normal text-ink/75">
                          {row.label}
                        </th>
                        <td className="px-4 py-3.5">
                          <Value value={row.free} />
                        </td>
                        <td className="bg-accent/[0.04] px-4 py-3.5">
                          <Value value={row.pro} />
                        </td>
                        <td className="px-4 py-3.5">
                          <Value value={row.business} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                ))}
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="shell grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="text-display-md md:sticky md:top-28">
              Before you
              <br />
              decide.
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              The questions people actually ask us, answered without a sales
              detour.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink"
            >
              <span className="link-underline">Ask something else</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <Accordion items={pricingFaqs} defaultOpen="price-1" />
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="shell">
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-line bg-surface p-8 md:flex-row md:items-center md:p-10">
            <div>
              <h2 className="font-display text-xl font-semibold tracking-tight md:text-2xl">
                Not sure which plan fits?
              </h2>
              <p className="mt-1.5 text-sm text-muted">
                Start free. We will tell you honestly when Pro stops being necessary.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/signup"
                className="inline-flex h-11 items-center gap-2 rounded-pill bg-accent px-5 text-sm font-medium text-accent-ink transition-[background-color,transform] hover:bg-accent-strong active:scale-[0.98]"
              >
                Start free
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center gap-2 rounded-pill border border-line px-5 text-sm font-medium text-ink transition-colors hover:bg-raised"
              >
                Talk to us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
