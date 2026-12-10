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
      <section className="relative overflow-hidden pb-14 pt-32 sm:pt-36 lg:pt-40">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="ledger-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black_20%,transparent_75%)]" />
          <div className="absolute -left-32 top-20 h-[26rem] w-[26rem] rounded-full bg-accent/[0.07] blur-[100px]" />
        </div>
        <div className="shell grid items-center gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
              MONTRA for business
            </div>
            <h1 className="mt-6 text-display-lg">
              Business money,
              <br />
              without the second app.
            </h1>
            <p className="mt-5 max-w-md text-[0.9375rem] leading-relaxed text-muted">
              Corporate cards with limits that hold, approvals that do not live
              in a group chat, and the same clear analytics you get for your own
              money.
            </p>
            <div className="mt-8 flex flex-wrap gap-2.5">
              <Link href="/signup" className={buttonStyles({ variant: "accent", size: "lg" })}>
                Open a business account
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link href="#pricing" className={buttonStyles({ variant: "outline", size: "lg" })}>
                Business pricing
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
              {["Roles and permissions", "Team cards", "Accounting exports"].map((item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <Check className="h-3 w-3 text-accent-text" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal delay={0.1}>
              <div className="relative rounded-xl border border-line bg-surface p-2.5 shadow-lift">
                <div className="rounded-lg border border-line/80 bg-bg/70 p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-[0.5625rem] font-medium uppercase tracking-[0.12em] text-muted">
                        Team spend · December
                      </p>
                      <p className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.04em] tabular">
                        {formatCurrency(10240, true)}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-pill bg-accent/15 px-2 py-0.5 text-[0.5625rem] font-semibold text-accent-text">
                      <TrendingUp className="h-2.5 w-2.5" aria-hidden />
                      On plan
                    </span>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {teamSpend.map((member) => (
                      <li key={member.name}>
                        <div className="flex items-center gap-2">
                          <Avatar name={member.name} size="xs" tone={member.tone} />
                          <span className="flex-1 text-[0.625rem] font-medium">{member.name}</span>
                          <span className="text-[0.5625rem] tabular text-muted">
                            {formatCurrency(member.spent, true)} / {formatCurrency(member.limit, true)}
                          </span>
                        </div>
                        <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-raised">
                          <div
                            className="h-full rounded-full bg-accent"
                            style={{ width: `${(member.spent / member.limit) * 100}%` }}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-2.5 rounded-lg border border-line/80 bg-bg/70 p-3.5">
                  <div className="flex items-center justify-between">
                    <p className="text-[0.5625rem] font-medium uppercase tracking-[0.12em] text-muted">
                      Approvals
                    </p>
                    <span className="rounded-full bg-negative/10 px-1.5 py-0.5 text-[0.5rem] font-semibold text-negative">
                      1 waiting
                    </span>
                  </div>
                  {approvals.slice(0, 2).map((approval) => (
                    <div key={approval.vendor} className="mt-2.5 flex items-center gap-2 border-t border-line/50 pt-2.5 first:border-0 first:pt-0">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-raised text-muted">
                        <Receipt className="h-3 w-3" aria-hidden />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[0.625rem] font-medium">{approval.vendor}</p>
                        <p className="text-[0.5rem] text-muted">{approval.person}</p>
                      </div>
                      <span className="text-[0.625rem] font-semibold tabular">
                        {formatCurrency(approval.amount)}
                      </span>
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          approval.status === "pending" ? "bg-warning" : "bg-positive"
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

      <section className="section border-t border-line">
        <div className="shell">
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <h2 className="text-display-md md:col-span-7">
              Run the company&apos;s money like a good product.
            </h2>
            <p className="text-sm leading-relaxed text-muted md:col-span-4 md:col-start-9">
              Three surfaces, one workspace. No separate admin login for the
              person who actually pays the bills.
            </p>
          </div>

          <div className="mt-10 grid gap-3 md:mt-14 md:grid-cols-12">
            <Reveal className="md:col-span-7">
              <article className="flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface p-6 md:p-7">
                <CreditCard className="h-4 w-4 text-muted" aria-hidden />
                <h3 className="mt-6 font-display text-xl font-semibold tracking-tight">
                  Corporate cards with real limits.
                </h3>
                <p className="mt-1.5 max-w-md text-[0.8125rem] leading-relaxed text-muted">
                  Issue a card per person or per vendor. Limits are enforced at
                  the moment of the charge, and freezing is instant.
                </p>
                <div className="relative mt-8 h-40 flex-1">
                  {[0, 1, 2].map((index) => (
                    <div
                      key={index}
                      className="absolute left-1/2 top-2 h-32 w-52 overflow-hidden rounded-md border border-line bg-ink text-bg shadow-lift"
                      style={{
                        transform: `translateX(calc(-50% + ${(index - 1) * 34}px)) rotate(${(index - 1) * 5}deg) translateY(${index === 1 ? -10 : 6}px)`,
                        zIndex: index === 1 ? 3 : index === 0 ? 2 : 1,
                      }}
                    >
                      <div className="flex h-full flex-col justify-between p-4">
                        <div className="flex items-center justify-between">
                          <span className="font-display text-[0.625rem] font-bold tracking-[0.16em]">
                            MONTRA
                          </span>
                          <span className="text-[0.5rem] uppercase tracking-wider text-bg/70">
                            {index === 1 ? "Physical" : "Virtual"}
                          </span>
                        </div>
                        <div>
                          <p className="text-[0.625rem] tracking-[0.2em] text-bg/70 tabular">
                            •••• {index === 1 ? "4412" : index === 0 ? "8871" : "2290"}
                          </p>
                          <p className="mt-2 text-[0.5rem] uppercase tracking-wider text-bg/70">
                            {index === 1 ? "Jordan Ellis" : index === 0 ? "Design" : "Ops"}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.06} className="md:col-span-5">
              <article className="flex h-full flex-col rounded-lg border border-line bg-surface p-6 md:p-7">
                <Users className="h-4 w-4 text-muted" aria-hidden />
                <h3 className="mt-6 font-display text-xl font-semibold tracking-tight">
                  Team expenses, settled in one place.
                </h3>
                <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-muted">
                  Receipts attached, categories correct, approvals visible to
                  everyone who needs them.
                </p>
                <ul className="mt-6 divide-y divide-line/60">
                  {approvals.map((approval) => (
                    <li key={approval.vendor} className="flex items-center gap-2.5 py-3 first:pt-0">
                      <Avatar name={approval.person} size="xs" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[0.6875rem] font-medium">{approval.vendor}</p>
                        <p className="text-[0.5625rem] text-muted">{approval.person}</p>
                      </div>
                      <span className="text-[0.6875rem] font-semibold tabular">
                        {formatCurrency(approval.amount)}
                      </span>
                      {approval.status === "pending" ? (
                        <Clock3 className="h-3 w-3 text-warning" aria-label="Pending" />
                      ) : (
                        <CircleCheck className="h-3 w-3 text-positive" aria-label="Approved" />
                      )}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>

            <Reveal delay={0.1} className="md:col-span-12">
              <article className="grid gap-8 rounded-lg border border-line bg-surface p-6 md:grid-cols-12 md:p-8">
                <div className="md:col-span-4">
                  <Layers className="h-4 w-4 text-muted" aria-hidden />
                  <h3 className="mt-6 font-display text-xl font-semibold tracking-tight">
                    Business analytics that end in a decision.
                  </h3>
                  <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-muted">
                    Burn, runway, category mix and team spend against plan, all
                    filterable and exportable.
                  </p>
                  <Link
                    href="/dashboard/analytics"
                    className="mt-5 inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-ink"
                  >
                    <span className="link-underline">Open analytics demo</span>
                    <ArrowRight className="h-3 w-3" aria-hidden />
                  </Link>
                </div>
                <div className="md:col-span-8">
                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { label: "Net burn", value: "−$4.2k" },
                      { label: "Runway", value: "14 mo" },
                      { label: "Team spend", value: "$10.2k" },
                    ].map((metric) => (
                      <div key={metric.label} className="rounded-md border border-line bg-bg/50 p-3">
                        <p className="text-[0.5625rem] uppercase tracking-wider text-muted">
                          {metric.label}
                        </p>
                        <p className="mt-1 font-display text-base font-semibold tabular">
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex h-28 items-end gap-2 rounded-md border border-line bg-bg/50 p-3">
                    {[42, 58, 46, 66, 54, 72, 62, 84, 70, 92, 78, 88].map((height, index) => (
                      <div key={index} className="flex flex-1 flex-col items-center gap-1">
                        <div
                          className={`w-full rounded-t-[2px] ${index % 2 === 0 ? "bg-accent/70" : "bg-chart5/50"}`}
                          style={{ height: `${height}%` }}
                        />
                        {index % 3 === 0 && (
                          <span className="text-[0.4375rem] text-muted">
                            {["J", "A", "J", "O"][index / 3]}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 flex items-center gap-4 text-[0.5rem] text-muted">
                    <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-accent/70" /> Operating</span>
                    <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-chart5/50" /> Payroll</span>
                    <span className="ml-auto">Jan – Dec 2026</span>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-surface/40">
        <div className="shell grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="text-display-md md:sticky md:top-28">Everyone gets the right view.</h2>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Permissions are explicit and visible. Nobody has to share a password to pay an invoice.
            </p>
          </div>
          <div className="grid gap-3 md:col-span-7 md:col-start-6 sm:grid-cols-2">
            <figure className="overflow-hidden rounded-lg border border-line bg-surface sm:col-span-2">
              <Image
                src="/images/business-team.jpg"
                alt="A team meeting around a table in a bright office"
                width={960}
                height={640}
                className="h-56 w-full object-cover md:h-72"
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-4 py-2.5 text-[0.625rem] text-muted">
                <span>Spending decisions are better when the whole team can see them.</span>
                <span>CC0 · StockSnap</span>
              </figcaption>
            </figure>
            {[
              { role: "Owner", detail: "Full access, billing, roles, account closure.", items: ["All accounts", "Team management", "Approvals"] },
              { role: "Finance", detail: "Cards, approvals, exports and reporting.", items: ["Cards & limits", "Approve spend", "Exports"] },
              { role: "Member", detail: "Their own card and receipts, nothing else.", items: ["Own card", "Upload receipts", "View own spend"] },
              { role: "Accountant", detail: "Read-only visibility with clean exports.", items: ["View only", "CSV / OFX export", "No card access"] },
            ].map((role) => (
              <div key={role.role} className="rounded-lg border border-line bg-surface p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-semibold tracking-tight">{role.role}</h3>
                  <ShieldCheck className="h-3.5 w-3.5 text-muted" aria-hidden />
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">{role.detail}</p>
                <ul className="mt-4 space-y-1.5 border-t border-line pt-3">
                  {role.items.map((item) => (
                    <li key={item} className="flex items-center gap-1.5 text-[0.6875rem] text-ink/75">
                      <Check className="h-2.5 w-2.5 text-accent-text" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="section scroll-mt-24 border-t border-line">
        <div className="shell">
          <div className="grid gap-8 rounded-xl border border-line bg-surface p-7 md:grid-cols-12 md:p-10">
            <div className="md:col-span-6">
              <div className="flex items-center gap-3 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                Business plan
              </div>
              <h2 className="mt-4 text-display-md">One plan for the whole team.</h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                {businessPlan.tagline} Includes everything in Pro, plus team
                workspaces, approvals and accounting exports. View-only guests
                are free.
              </p>
              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="font-display text-4xl font-semibold tracking-[-0.05em] tabular">
                  ${businessPlan.monthly}
                </span>
                <span className="text-xs text-muted">/ month · or ${businessPlan.yearlyMonthly} billed yearly</span>
              </div>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <Link href="/signup" className={buttonStyles({ variant: "accent", size: "md" })}>
                  Start a business workspace
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
                <Link href="/contact" className={buttonStyles({ variant: "outline", size: "md" })}>
                  Talk to sales
                </Link>
              </div>
            </div>
            <div className="md:col-span-5 md:col-start-8">
              <ul className="grid gap-2.5">
                {businessPlan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-[0.8125rem] text-ink/80">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-text" aria-hidden />
                    {feature}
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-line pt-4 text-[0.6875rem] leading-relaxed text-muted">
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
