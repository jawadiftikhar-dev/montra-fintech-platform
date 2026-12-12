import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleCheck,
  Clock3,
  CreditCard,
  Layers,
  Receipt,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Avatar } from "@/components/ui/avatar";
import { buttonStyles } from "@/components/ui/button";
import { plans } from "@/data/pricing";
import { formatCurrency } from "@/lib/utils";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "Business",
  description:
    "MONTRA for business: corporate cards with real limits, team expense management, approval workflows and financial analytics in the same calm workspace.",
  alternates: { canonical: "/business" },
};

const teamSpend = [
  { name: "Jordan Ellis", role: "Founder", spent: 4820, limit: 6000, tone: "accent" as const },
  { name: "Maya Chen", role: "Design", spent: 3140, limit: 4000, tone: "neutral" as const },
  { name: "Daniel Okafor", role: "Ops", spent: 2280, limit: 3500, tone: "neutral" as const },
];

const approvals = [
  { vendor: "Northwind Supply", amount: 1240, person: "Maya Chen", status: "pending" },
  { vendor: "AWS", amount: 428.9, person: "Daniel Okafor", status: "approved" },
  { vendor: "Sable Studio", amount: 850, person: "Jordan Ellis", status: "approved" },
];

const businessPlan = plans.find((plan) => plan.id === "business")!;

export default function BusinessPage() {
  return (
    <>
      <section className="biz-hero">
        <div aria-hidden className="biz-hero__decor">
          <div className="biz-hero__grid" />
          <div className="biz-hero__glow" />
        </div>
        <div className="shell biz-hero__layout">
          <div className="biz-hero__copy">
            <div className="biz-hero__eyebrow">
              <span className="biz-hero__dot" aria-hidden />
              MONTRA for business
            </div>
            <h1 className="biz-hero__title display-lg">
              Business money,
              <br />
              without the second app.
            </h1>
            <p className="biz-hero__desc">
              Corporate cards with limits that hold, approvals that do not live
              in a group chat, and the same clear analytics you get for your own
              money.
            </p>
            <div className="biz-hero__actions">
              <Link href="/signup" className={buttonStyles({ variant: "accent", size: "lg" })}>
                Open a business account
                <ArrowUpRight className="biz-hero__btn-icon" aria-hidden />
              </Link>
              <Link href="#pricing" className={buttonStyles({ variant: "outline", size: "lg" })}>
                Business pricing
                <ArrowRight className="biz-hero__btn-icon" aria-hidden />
              </Link>
            </div>
            <ul className="biz-hero__assurances">
              {["Roles and permissions", "Team cards", "Accounting exports"].map((item) => (
                <li key={item} className="biz-hero__assurance">
                  <Check className="biz-hero__check" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="biz-hero__visual">
            <Reveal delay={0.1}>
              <div className="biz-spend">
                <div className="biz-spend__inner">
                  <div className="biz-spend__head">
                    <div>
                      <p className="biz-spend__label">
                        Team spend · December
                      </p>
                      <p className="biz-spend__total">
                        {formatCurrency(10240, true)}
                      </p>
                    </div>
                    <span className="biz-spend__badge">
                      <TrendingUp className="biz-spend__badge-icon" aria-hidden />
                      On plan
                    </span>
                  </div>
                  <ul className="biz-spend__list">
                    {teamSpend.map((member) => (
                      <li key={member.name}>
                        <div className="biz-spend__member">
                          <Avatar name={member.name} size="xs" tone={member.tone} />
                          <span className="biz-spend__member-name">{member.name}</span>
                          <span className="biz-spend__member-nums">
                            {formatCurrency(member.spent, true)} / {formatCurrency(member.limit, true)}
                          </span>
                        </div>
                        <div className="biz-spend__meter">
                          <div
                            className="biz-spend__meter-fill"
                            style={{ width: `${(member.spent / member.limit) * 100}%` }}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="biz-approvals">
                  <div className="biz-approvals__head">
                    <p className="biz-approvals__label">
                      Approvals
                    </p>
                    <span className="biz-approvals__waiting">
                      1 waiting
                    </span>
                  </div>
                  {approvals.slice(0, 2).map((approval) => (
                    <div key={approval.vendor} className="biz-approvals__row">
                      <span className="biz-approvals__icon">
                        <Receipt className="biz-approvals__icon-svg" aria-hidden />
                      </span>
                      <div className="biz-approvals__main">
                        <p className="biz-approvals__vendor">{approval.vendor}</p>
                        <p className="biz-approvals__person">{approval.person}</p>
                      </div>
                      <span className="biz-approvals__amount">
                        {formatCurrency(approval.amount)}
                      </span>
                      <span
                        className={`biz-approvals__status ${
                          approval.status === "pending"
                            ? "biz-approvals__status--pending"
                            : "biz-approvals__status--approved"
                        }`}
                        title={approval.status}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section biz-surfaces">
        <div className="shell">
          <div className="biz-surfaces__intro">
            <h2 className="biz-surfaces__title display-md">
              Run the company&apos;s money like a good product.
            </h2>
            <p className="biz-surfaces__desc">
              Three surfaces, one workspace. No separate admin login for the
              person who actually pays the bills.
            </p>
          </div>

          <div className="biz-surfaces__grid">
            <Reveal className="biz-surfaces__cards">
              <article className="biz-card biz-card--cards">
                <CreditCard className="biz-card__icon" aria-hidden />
                <h3 className="biz-card__title">
                  Corporate cards with real limits.
                </h3>
                <p className="biz-card__body">
                  Issue a card per person or per vendor. Limits are enforced at
                  the moment of the charge, and freezing is instant.
                </p>
                <div className="biz-card-stack">
                  {[0, 1, 2].map((index) => (
                    <div
                      key={index}
                      className="biz-card-stack__item"
                      style={{
                        transform: `translateX(calc(-50% + ${(index - 1) * 34}px)) rotate(${(index - 1) * 5}deg) translateY(${index === 1 ? -10 : 6}px)`,
                        zIndex: index === 1 ? 3 : index === 0 ? 2 : 1,
                      }}
                    >
                      <div className="biz-card-stack__inner">
                        <div className="biz-card-stack__top">
                          <span className="biz-card-stack__brand">
                            MONTRA
                          </span>
                          <span className="biz-card-stack__kind">
                            {index === 1 ? "Physical" : "Virtual"}
                          </span>
                        </div>
                        <div>
                          <p className="biz-card-stack__number">
                            •••• {index === 1 ? "4412" : index === 0 ? "8871" : "2290"}
                          </p>
                          <p className="biz-card-stack__holder">
                            {index === 1 ? "Jordan Ellis" : index === 0 ? "Design" : "Ops"}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.06} className="biz-surfaces__team">
              <article className="biz-card">
                <Users className="biz-card__icon" aria-hidden />
                <h3 className="biz-card__title">
                  Team expenses, settled in one place.
                </h3>
                <p className="biz-card__body">
                  Receipts attached, categories correct, approvals visible to
                  everyone who needs them.
                </p>
                <ul className="biz-team">
                  {approvals.map((approval) => (
                    <li key={approval.vendor} className="biz-team__row">
                      <Avatar name={approval.person} size="xs" />
                      <div className="biz-team__main">
                        <p className="biz-team__vendor">{approval.vendor}</p>
                        <p className="biz-team__person">{approval.person}</p>
                      </div>
                      <span className="biz-team__amount">
                        {formatCurrency(approval.amount)}
                      </span>
                      {approval.status === "pending" ? (
                        <Clock3 className="biz-team__status biz-team__status--pending" aria-label="Pending" />
                      ) : (
                        <CircleCheck className="biz-team__status biz-team__status--approved" aria-label="Approved" />
                      )}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>

            <Reveal delay={0.1} className="biz-surfaces__analytics">
              <article className="biz-card biz-analytics">
                <div className="biz-analytics__copy">
                  <Layers className="biz-card__icon" aria-hidden />
                  <h3 className="biz-card__title">
                    Business analytics that end in a decision.
                  </h3>
                  <p className="biz-card__body">
                    Burn, runway, category mix and team spend against plan, all
                    filterable and exportable.
                  </p>
                  <Link
                    href="/dashboard/analytics"
                    className="biz-card__link"
                  >
                    <span className="biz-card__link-label">Open analytics demo</span>
                    <ArrowRight className="biz-card__link-icon" aria-hidden />
                  </Link>
                </div>
                <div className="biz-analytics__viz">
                  <div className="biz-analytics__metrics">
                    {[
                      { label: "Net burn", value: "−Rs 4.2k" },
                      { label: "Runway", value: "14 mo" },
                      { label: "Team spend", value: "Rs 10.2k" },
                    ].map((metric) => (
                      <div key={metric.label} className="biz-metric">
                        <p className="biz-metric__label">
                          {metric.label}
                        </p>
                        <p className="biz-metric__value">
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="biz-analytics__chart">
                    {[42, 58, 46, 66, 54, 72, 62, 84, 70, 92, 78, 88].map((height, index) => (
                      <div key={index} className="biz-analytics__bar-col">
                        <div
                          className={`biz-analytics__bar ${
                            index % 2 === 0
                              ? "biz-analytics__bar--accent"
                              : "biz-analytics__bar--alt"
                          }`}
                          style={{ height: `${height}%` }}
                        />
                        {index % 3 === 0 && (
                          <span className="biz-analytics__axis">
                            {["J", "A", "J", "O"][index / 3]}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="biz-analytics__legend">
                    <span className="biz-analytics__legend-item"><span className="biz-analytics__legend-dot biz-analytics__legend-dot--accent" /> Operating</span>
                    <span className="biz-analytics__legend-item"><span className="biz-analytics__legend-dot biz-analytics__legend-dot--alt" /> Payroll</span>
                    <span className="biz-analytics__period">Jan – Dec 2026</span>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section biz-roles">
        <div className="shell biz-roles__layout">
          <div className="biz-roles__intro">
            <h2 className="biz-roles__title display-md">Everyone gets the right view.</h2>
            <p className="biz-roles__desc">
              Permissions are explicit and visible. Nobody has to share a password to pay an invoice.
            </p>
          </div>
          <div className="biz-roles__content">
            <figure className="biz-roles__figure">
              <Image
                src={asset("/images/business-team.webp")}
                alt="A team meeting around a table in a bright office"
                width={1280}
                height={832}
                className="biz-roles__image"
              />
              <figcaption className="biz-roles__caption">
                <span>Spending decisions are better when the whole team can see them.</span>
                <span>MONTRA · 2026</span>
              </figcaption>
            </figure>
            {[
              { role: "Owner", detail: "Full access, billing, roles, account closure.", items: ["All accounts", "Team management", "Approvals"] },
              { role: "Finance", detail: "Cards, approvals, exports and reporting.", items: ["Cards & limits", "Approve spend", "Exports"] },
              { role: "Member", detail: "Their own card and receipts, nothing else.", items: ["Own card", "Upload receipts", "View own spend"] },
              { role: "Accountant", detail: "Read-only visibility with clean exports.", items: ["View only", "CSV / OFX export", "No card access"] },
            ].map((role) => (
              <div key={role.role} className="biz-role">
                <div className="biz-role__head">
                  <h3 className="biz-role__title">{role.role}</h3>
                  <ShieldCheck className="biz-role__shield" aria-hidden />
                </div>
                <p className="biz-role__desc">{role.detail}</p>
                <ul className="biz-role__items">
                  {role.items.map((item) => (
                    <li key={item} className="biz-role__item">
                      <Check className="biz-role__check" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="section biz-pricing">
        <div className="shell">
          <div className="biz-pricing__panel">
            <div className="biz-pricing__copy">
              <div className="biz-pricing__eyebrow">
                <span className="biz-pricing__dot" aria-hidden />
                Business plan
              </div>
              <h2 className="biz-pricing__title display-md">One plan for the whole team.</h2>
              <p className="biz-pricing__desc">
                {businessPlan.tagline} Includes everything in Pro, plus team
                workspaces, approvals and accounting exports. View-only guests
                are free.
              </p>
              <div className="biz-pricing__price">
                <span className="biz-pricing__amount">
                  ${businessPlan.monthly}
                </span>
                <span className="biz-pricing__period">/ month · or ${businessPlan.yearlyMonthly} billed yearly</span>
              </div>
              <div className="biz-pricing__actions">
                <Link href="/signup" className={buttonStyles({ variant: "accent", size: "md" })}>
                  Start a business workspace
                  <ArrowUpRight className="biz-pricing__btn-icon" aria-hidden />
                </Link>
                <Link href="/contact" className={buttonStyles({ variant: "outline", size: "md" })}>
                  Talk to sales
                </Link>
              </div>
            </div>
            <div className="biz-pricing__features-wrap">
              <ul className="biz-pricing__features">
                {businessPlan.features.map((feature) => (
                  <li key={feature} className="biz-pricing__feature">
                    <Check className="biz-pricing__check" aria-hidden />
                    {feature}
                  </li>
                ))}
              </ul>
              <p className="biz-pricing__note">
                Demo note: business banking in this concept is simulated. A
                production deployment would operate through regulated partners.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
