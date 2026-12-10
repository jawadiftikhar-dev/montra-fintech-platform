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
      <span className="price-value price-value--yes">
        <Check className="price-value__icon" aria-label="Included" />
      </span>
    );
  }
  if (value === false) {
    return <Minus className="price-value__minus" aria-label="Not included" />;
  }
  return <span className="price-value price-value--text">{value}</span>;
}

export default function PricingPage() {
  return (
    <>
      <section className="price-hero">
        <div aria-hidden className="price-hero__decor">
          <div className="price-hero__grid" />
          <div className="price-hero__glow" />
        </div>
        <div className="shell">
          <div className="price-hero__eyebrow">
            <span className="price-hero__dot" aria-hidden />
            Pricing
          </div>
          <div className="price-hero__layout">
            <h1 className="price-hero__title display-lg">
              Pay for clarity,
              <br />
              not for seats you don&apos;t use.
            </h1>
            <p className="price-hero__desc">
              Three plans with the limits written down. Start free, upgrade
              when the tool has already earned it.
            </p>
          </div>
        </div>
      </section>

      <section className="price-plans-block">
        <div className="shell">
          <PricingPlans />
        </div>
      </section>

      <section className="section price-compare">
        <div className="shell">
          <div className="price-compare__intro">
            <h2 className="price-compare__title display-md">The whole comparison.</h2>
            <p className="price-compare__desc">
              No asterisks in the fine print. If something is limited, the limit
              is in this table.
            </p>
          </div>

          <Reveal className="price-compare__panel">
            <div className="price-compare__scroller">
              <table className="price-compare__table">
                <caption className="sr-only">
                  MONTRA plan comparison
                </caption>
                <thead className="price-compare__thead">
                  <tr className="price-compare__head-row">
                    <th scope="col" className="price-compare__th">
                      Feature
                    </th>
                    {["Free", "Pro", "Business"].map((plan) => (
                      <th
                        key={plan}
                        scope="col"
                        className={`price-compare__plan ${
                          plan === "Pro" ? "price-compare__plan--featured" : ""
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
                        className="price-compare__group"
                      >
                        {group.group}
                      </th>
                    </tr>
                    {group.rows.map((row) => (
                      <tr key={row.label} className="price-compare__row">
                        <th scope="row" className="price-compare__label">
                          {row.label}
                        </th>
                        <td className="price-compare__cell">
                          <Value value={row.free} />
                        </td>
                        <td className="price-compare__cell price-compare__cell--featured">
                          <Value value={row.pro} />
                        </td>
                        <td className="price-compare__cell">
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

      <section className="section price-faq">
        <div className="shell price-faq__layout">
          <div className="price-faq__intro">
            <h2 className="price-faq__title display-md">
              Before you
              <br />
              decide.
            </h2>
            <p className="price-faq__desc">
              The questions people actually ask us, answered without a sales
              detour.
            </p>
            <Link
              href="/contact"
              className="price-faq__link"
            >
              <span className="price-faq__link-label">Ask something else</span>
              <ArrowUpRight className="price-faq__link-icon" aria-hidden />
            </Link>
          </div>
          <div className="price-faq__panel">
            <Accordion items={pricingFaqs} defaultOpen="price-1" />
          </div>
        </div>
      </section>

      <section className="price-cta">
        <div className="shell">
          <div className="price-cta__panel">
            <div className="price-cta__copy">
              <h2 className="price-cta__title">
                Not sure which plan fits?
              </h2>
              <p className="price-cta__desc">
                Start free. We will tell you honestly when Pro stops being necessary.
              </p>
            </div>
            <div className="price-cta__actions">
              <Link
                href="/signup"
                className="price-cta__btn price-cta__btn--solid"
              >
                Start free
                <ArrowUpRight className="price-cta__btn-icon" aria-hidden />
              </Link>
              <Link
                href="/contact"
                className="price-cta__btn price-cta__btn--outline"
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
