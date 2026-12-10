"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Lock,
  Send,
  Snowflake,
} from "lucide-react";
import { Tabs } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Sparkline } from "@/components/charts/sparkline";
import { SectionIntro } from "../section-intro";
import { monthlyCashflow, spendingByCategory } from "@/data/analytics";
import { formatMonth } from "@/lib/utils";

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "cards", label: "Cards" },
  { id: "payments", label: "Payments" },
  { id: "analytics", label: "Analytics" },
];

const copy: Record<
  string,
  { title: string; body: string; bullets: string[]; href: string }
> = {
  overview: {
    title: "The whole picture, before the decision.",
    body: "Balances, pending charges, upcoming bills and this month's pace, reconciled into one number you can trust.",
    bullets: ["Available, not just posted", "Bills surfaced a week early", "Month-end forecast"],
    href: "/features/money-management",
  },
  cards: {
    title: "A card for every context.",
    body: "One physical card, as many virtual cards as you need, each with its own ceiling and an instant freeze.",
    bullets: ["Per-vendor virtual cards", "Limits enforced live", "Freeze in one tap"],
    href: "/features/cards",
  },
  payments: {
    title: "Send money without the guesswork.",
    body: "Fees, limits and arrival time are shown before you confirm, then the transfer is tracked to completion.",
    bullets: ["Clear fees up front", "Scheduled and recurring", "Saved, verified recipients"],
    href: "/features/instant-transfers",
  },
  analytics: {
    title: "Charts that answer a question.",
    body: "Where it went, whether that is normal for you, and what happens next if nothing changes.",
    bullets: ["Income against expenses", "Category trends", "Any two periods compared"],
    href: "/features/financial-analytics",
  },
};

const EASE = [0.22, 1, 0.36, 1] as const;

export function ProductShowcase() {
  const [tab, setTab] = useState("overview");
  const active = copy[tab];

  return (
    <section className="section border-t border-line bg-surface/40">
      <div className="shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionIntro
            className="flex-1"
            title={
              <>
                The product,
                <br className="hidden sm:block" /> in four views.
              </>
            }
            description="Not four dashboards. Four questions, each answered on one screen."
          />
          <Tabs
            tabs={tabs}
            value={tab}
            onChange={setTab}
            ariaLabel="Product preview"
            className="shrink-0 self-start md:self-end"
          />
        </div>

        <div className="mt-10 overflow-hidden rounded-xl border border-line bg-bg md:mt-14">
          <div className="grid lg:grid-cols-12">
            <div className="order-2 flex flex-col justify-between p-6 md:p-8 lg:order-1 lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  <p className="text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-muted">
                    {String(tabs.findIndex((t) => t.id === tab) + 1).padStart(2, "0")} / 04
                  </p>
                  <h3 className="mt-3 max-w-xs font-display text-2xl font-semibold leading-[1.1] tracking-[-0.03em] md:text-[1.75rem]">
                    {active.title}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                    {active.body}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {active.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-center gap-2 text-[0.8125rem] text-ink/80"
                      >
                        <Check className="h-3.5 w-3.5 text-accent-text" aria-hidden />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
              <Link
                href={active.href}
                className="mt-8 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-muted"
              >
                Read about this
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>

            <div className="relative order-1 min-h-[22rem] border-b border-line bg-raised/30 p-5 md:p-8 lg:order-2 lg:col-span-7 lg:min-h-[26rem] lg:border-b-0 lg:border-l">
              <div className="dot-grid absolute inset-0 opacity-40" aria-hidden />
              <div className="relative flex h-full items-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={tab}
                    initial={{ opacity: 0, y: 16, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.99 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="w-full"
                  >
                    {tab === "overview" && <OverviewVisual />}
                    {tab === "cards" && <CardsVisual />}
                    {tab === "payments" && <PaymentsVisual />}
                    {tab === "analytics" && <AnalyticsVisual />}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PanelShell({
  title,
  action,
  children,
}: {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border border-line bg-surface p-4 shadow-soft md:p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-muted">
          {title}
        </p>
        {action}
      </div>
      {children}
    </div>
  );
}

function OverviewVisual() {
  return (
    <div className="space-y-3">
      <PanelShell
        title="Total balance"
        action={
          <span className="rounded-pill bg-accent/15 px-2 py-0.5 text-[0.5625rem] font-semibold text-accent-text">
            +2.4%
          </span>
        }
      >
        <p className="mt-2 font-display text-3xl font-semibold tracking-[-0.04em] tabular">
          $128,821.17
        </p>
        <div className="mt-3 h-16">
          <Sparkline
            values={[58, 62, 60, 68, 64, 72, 69, 78, 74, 84, 80, 92]}
            height={64}
            className="h-full w-full"
            animate={false}
          />
        </div>
      </PanelShell>
      <div className="grid grid-cols-3 gap-2.5">
        {[
          { label: "Income", value: "$8,250", positive: true },
          { label: "Expenses", value: "$4,869", positive: false },
          { label: "Saved", value: "41%", positive: true },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-md border border-line bg-surface p-3"
          >
            <p className="text-[0.5625rem] uppercase tracking-wider text-muted">
              {item.label}
            </p>
            <p
              className={`mt-1 font-display text-sm font-semibold tabular ${
                item.positive ? "text-positive" : "text-ink"
              }`}
            >
              {item.value}
            </p>
          </div>
        ))}
      </div>
      <div className="rounded-md border border-line bg-surface px-4 py-2">
        {[
          ["Halcyon Studio", "+$1,850.00", true],
          ["Northwind Market", "−$84.32", false],
        ].map(([name, amount, positive]) => (
          <div
            key={name as string}
            className="flex items-center justify-between border-b border-line/60 py-2.5 text-xs last:border-0"
          >
            <span className="font-medium">{name}</span>
            <span
              className={`font-semibold tabular ${
                positive ? "text-positive" : "text-ink"
              }`}
            >
              {amount}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CardsVisual() {
  const [frozen, setFrozen] = useState(false);
  return (
    <div className="space-y-3">
      <div className="relative overflow-hidden rounded-lg bg-ink p-5 text-bg shadow-lift">
        <div className="flex items-start justify-between">
          <span className="font-display text-sm font-bold tracking-[0.16em]">
            MONTRA
          </span>
          <span className="text-[0.5625rem] uppercase tracking-[0.18em] text-bg/70">
            Virtual · Visa
          </span>
        </div>
        <p className="mt-12 text-base tracking-[0.24em] text-bg/85 tabular">
          •••• •••• •••• 8871
        </p>
        <div className="mt-5 flex items-end justify-between text-[0.5625rem] uppercase tracking-wider text-bg/70">
          <span>Jordan Ellis</span>
          <span className="tabular">03 / 28</span>
        </div>
        <div
          aria-hidden
          className="absolute -right-10 -top-10 h-40 w-40 rounded-full border border-bg/10"
        />
        <div
          aria-hidden
          className="absolute -right-4 top-6 h-24 w-24 rounded-full border border-accent/25"
        />
        <AnimatePresence>
          {frozen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-bg/50 backdrop-blur-[3px]"
            >
              <Snowflake className="h-6 w-6 text-bg" aria-hidden />
              <span className="text-[0.625rem] font-semibold uppercase tracking-[0.16em]">
                Frozen
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <PanelShell
        title="Card status"
        action={
          <span
            className={`inline-flex items-center gap-1.5 text-[0.625rem] font-semibold ${
              frozen ? "text-negative" : "text-positive"
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />
            {frozen ? "Frozen" : "Active"}
          </span>
        }
      >
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs">
            <Lock className="h-3.5 w-3.5 text-muted" aria-hidden />
            {frozen ? "Charges will be declined" : "Freeze this card instantly"}
          </div>
          <Switch
            checked={frozen}
            onChange={setFrozen}
            label="Freeze virtual card"
          />
        </div>
        <div className="mt-4 flex items-center justify-between text-[0.625rem]">
          <span className="text-muted">Spent this month</span>
          <span className="font-medium tabular">$312.18 / $1,500.00</span>
        </div>
        <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-raised">
          <div className="h-full w-[21%] rounded-full bg-accent" />
        </div>
      </PanelShell>
    </div>
  );
}

function PaymentsVisual() {
  const [recipient, setRecipient] = useState("Maya Chen");
  const [sent, setSent] = useState(false);
  const people = ["Maya Chen", "Halcyon", "Noah W."];

  return (
    <PanelShell
      title="Send money"
      action={
        <span className="inline-flex items-center gap-1 text-[0.5625rem] text-muted">
          <Lock className="h-2.5 w-2.5" aria-hidden />
          Secure
        </span>
      }
    >
      <div className="mt-4 flex gap-1.5">
        {people.map((person) => (
          <button
            key={person}
            type="button"
            onClick={() => {
              setRecipient(person);
              setSent(false);
            }}
            className={`rounded-pill border px-2.5 py-1.5 text-[0.625rem] font-medium transition-colors ${
              recipient === person
                ? "border-accent bg-accent/10 text-ink"
                : "border-line text-muted hover:text-ink"
            }`}
          >
            {person}
          </button>
        ))}
      </div>
      <p className="mt-6 text-[0.5625rem] uppercase tracking-wider text-muted">
        Amount
      </p>
      <p className="mt-1 font-display text-4xl font-semibold tracking-[-0.04em] tabular">
        $420<span className="text-muted">.00</span>
      </p>
      <div className="mt-4 flex items-center justify-between border-t border-line/70 pt-3 text-[0.625rem] text-muted">
        <span>Arrives instantly · no fee</span>
        <span className="tabular">Balance after: $12,060.32</span>
      </div>
      <button
        type="button"
        onClick={() => setSent(true)}
        className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-pill bg-accent text-[0.75rem] font-semibold text-accent-ink transition-[background-color,transform] hover:bg-accent-strong active:scale-[0.99]"
      >
        {sent ? (
          <>
            <Check className="h-3.5 w-3.5" aria-hidden />
            Sent to {recipient} · demo only
          </>
        ) : (
          <>
            Review transfer
            <Send className="h-3 w-3" aria-hidden />
          </>
        )}
      </button>
    </PanelShell>
  );
}

function AnalyticsVisual() {
  const total = spendingByCategory.slice(0, 4).reduce((sum, item) => sum + item.value, 0);
  const segments = spendingByCategory.slice(0, 4);
  const circumference = 2 * Math.PI * 34;
  const toneClass = {
    chart1: "stroke-chart1",
    chart2: "stroke-chart2",
    chart3: "stroke-chart3",
    chart4: "stroke-chart4",
    chart5: "stroke-chart5",
    chart6: "stroke-chart6",
  };
  const toneBg = {
    chart1: "bg-chart1",
    chart2: "bg-chart2",
    chart3: "bg-chart3",
    chart4: "bg-chart4",
    chart5: "bg-chart5",
    chart6: "bg-chart6",
  };
  let offset = 0;

  const max = Math.max(...monthlyCashflow.slice(-6).map((m) => Math.max(m.income, m.expenses)));

  return (
    <div className="space-y-3">
      <PanelShell
        title="Spending mix"
        action={
          <span className="text-[0.5625rem] text-muted">December</span>
        }
      >
        <div className="mt-3 flex items-center gap-6">
          <div className="relative h-24 w-24 shrink-0">
            <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90" aria-hidden>
              <circle cx="40" cy="40" r="34" fill="none" strokeWidth="8" className="stroke-raised" />
              {segments.map((segment) => {
                const length = (segment.value / total) * circumference;
                const dash = `${length} ${circumference - length}`;
                const el = (
                  <circle
                    key={segment.category}
                    cx="40"
                    cy="40"
                    r="34"
                    fill="none"
                    strokeWidth="8"
                    strokeDasharray={dash}
                    strokeDashoffset={-offset}
                    strokeLinecap="butt"
                    className={toneClass[segment.tone]}
                  />
                );
                offset += length;
                return el;
              })}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-sm font-semibold tabular">$4.9k</span>
              <span className="text-[0.5rem] uppercase tracking-wider text-muted">spent</span>
            </div>
          </div>
          <ul className="flex-1 space-y-1.5">
            {segments.map((segment) => (
              <li key={segment.category} className="flex items-center justify-between gap-2 text-[0.625rem]">
                <span className="flex items-center gap-1.5 text-muted">
                  <span className={`h-1.5 w-1.5 rounded-full ${toneBg[segment.tone]}`} />
                  {segment.category}
                </span>
                <span className="font-medium tabular">
                  {Math.round((segment.value / total) * 100)}%
                </span>
              </li>
            ))}
          </ul>
        </div>
      </PanelShell>

      <PanelShell
        title="Income vs expenses"
        action={<span className="text-[0.5625rem] text-muted">Last 6 months</span>}
      >
        <div className="mt-4 flex h-24 items-end gap-2.5">
          {monthlyCashflow.slice(-6).map((month) => (
            <div key={month.month} className="flex flex-1 flex-col items-center gap-1">
              <div className="flex h-20 w-full items-end justify-center gap-0.5">
                <motion.span
                  initial={{ height: 0 }}
                  whileInView={{ height: `${(month.income / max) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, ease: EASE }}
                  className="w-1/2 rounded-t-[2px] bg-accent/70"
                  title="Income"
                />
                <motion.span
                  initial={{ height: 0 }}
                  whileInView={{ height: `${(month.expenses / max) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
                  className="w-1/2 rounded-t-[2px] bg-chart5/60"
                  title="Expenses"
                />
              </div>
              <span className="text-[0.5rem] text-muted">{formatMonth(month.month)}</span>
            </div>
          ))}
        </div>
      </PanelShell>
    </div>
  );
}
