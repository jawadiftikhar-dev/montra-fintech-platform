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
    <section className="section home-show">
      <div className="shell">
        <div className="home-show__head">
          <SectionIntro
            className="home-show__intro"
            title={
              <>
                The product,
                <br className="home-show__break" /> in four views.
              </>
            }
            description="Not four dashboards. Four questions, each answered on one screen."
          />
          <Tabs
            tabs={tabs}
            value={tab}
            onChange={setTab}
            ariaLabel="Product preview"
            className="home-show__tabs"
          />
        </div>

        <div className="home-show__frame">
          <div className="home-show__grid">
            <div className="home-show__copy">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="home-show__panel"
                >
                  <p className="home-show__index">
                    {String(tabs.findIndex((t) => t.id === tab) + 1).padStart(2, "0")} / 04
                  </p>
                  <h3 className="home-show__title">
                    {active.title}
                  </h3>
                  <p className="home-show__body">
                    {active.body}
                  </p>
                  <ul className="home-show__bullets">
                    {active.bullets.map((bullet) => (
                      <li key={bullet} className="home-show__bullet">
                        <Check className="home-icon home-icon--sm home-show__bullet-icon" aria-hidden />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
              <Link href={active.href} className="home-show__link">
                Read about this
                <ArrowRight className="home-icon home-icon--sm" aria-hidden />
              </Link>
            </div>

            <div className="home-show__stage">
              <div className="home-show__dots" aria-hidden />
              <div className="home-show__stage-inner">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={tab}
                    initial={{ opacity: 0, y: 16, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.99 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="home-show__visual"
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
    <div className="home-show__card">
      <div className="home-show__card-head">
        <p className="home-show__card-title">{title}</p>
        {action}
      </div>
      {children}
    </div>
  );
}

function OverviewVisual() {
  return (
    <div className="home-show__stack">
      <PanelShell
        title="Total balance"
        action={
          <span className="home-show__delta">+2.4%</span>
        }
      >
        <p className="home-show__balance tabular">Rs 36,069,927.60</p>
        <div className="home-show__sparkline">
          <Sparkline
            values={[58, 62, 60, 68, 64, 72, 69, 78, 74, 84, 80, 92]}
            height={64}
            className="home-spark"
            animate={false}
          />
        </div>
      </PanelShell>
      <div className="home-show__stats">
        {[
          { label: "Income", value: "Rs 2,310,000", positive: true },
          { label: "Expenses", value: "Rs 1,363,320", positive: false },
          { label: "Saved", value: "41%", positive: true },
        ].map((item) => (
          <div key={item.label} className="home-show__stat">
            <p className="home-show__stat-label">{item.label}</p>
            <p
              className={
                item.positive
                  ? "home-show__stat-value home-show__stat-value--positive tabular"
                  : "home-show__stat-value tabular"
              }
            >
              {item.value}
            </p>
          </div>
        ))}
      </div>
      <div className="home-show__transactions">
        {[
          ["Halcyon Studio", "+Rs 518,000.00", true],
          ["Northwind Market", "−Rs 23,609.60", false],
        ].map(([name, amount, positive]) => (
          <div key={name as string} className="home-show__transaction">
            <span className="home-show__transaction-name">{name}</span>
            <span
              className={
                positive
                  ? "home-show__transaction-amount home-show__transaction-amount--positive tabular"
                  : "home-show__transaction-amount tabular"
              }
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
    <div className="home-show__stack">
      <div className="home-show__bankcard">
        <div className="home-show__bankcard-head">
          <span className="home-show__bankcard-brand">MONTRA</span>
          <span className="home-show__bankcard-kind">Virtual · Visa</span>
        </div>
        <p className="home-show__bankcard-number tabular">
          •••• •••• •••• 8871
        </p>
        <div className="home-show__bankcard-foot">
          <span>Jordan Ellis</span>
          <span className="tabular">03 / 28</span>
        </div>
        <div aria-hidden className="home-show__ring home-show__ring--lg" />
        <div aria-hidden className="home-show__ring home-show__ring--sm" />
        <AnimatePresence>
          {frozen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="home-show__frozen"
            >
              <Snowflake className="home-icon home-icon--lg home-show__frozen-icon" aria-hidden />
              <span className="home-show__frozen-label">Frozen</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <PanelShell
        title="Card status"
        action={
          <span
            className={
              frozen
                ? "home-show__status home-show__status--frozen"
                : "home-show__status home-show__status--active"
            }
          >
            <span className="home-show__status-dot" aria-hidden />
            {frozen ? "Frozen" : "Active"}
          </span>
        }
      >
        <div className="home-show__lock-row">
          <div className="home-show__lock">
            <Lock className="home-icon home-icon--sm home-icon--muted" aria-hidden />
            {frozen ? "Charges will be declined" : "Freeze this card instantly"}
          </div>
          <Switch
            checked={frozen}
            onChange={setFrozen}
            label="Freeze virtual card"
          />
        </div>
        <div className="home-show__spent">
          <span className="home-show__spent-label">Spent this month</span>
          <span className="home-show__spent-value tabular">Rs 87,410.40 / Rs 420,000.00</span>
        </div>
        <div className="home-show__meter">
          <div className="home-show__meter-fill" />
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
        <span className="home-show__secure">
          <Lock className="home-icon home-icon--2xs" aria-hidden />
          Secure
        </span>
      }
    >
      <div className="home-show__people">
        {people.map((person) => (
          <button
            key={person}
            type="button"
            onClick={() => {
              setRecipient(person);
              setSent(false);
            }}
            className={
              recipient === person
                ? "home-show__person is-active"
                : "home-show__person"
            }
          >
            {person}
          </button>
        ))}
      </div>
      <p className="home-show__amount-label">Amount</p>
      <p className="home-show__amount tabular">
        Rs 117,600<span className="home-show__amount-cents">.00</span>
      </p>
      <div className="home-show__transfer-meta">
        <span>Arrives instantly · no fee</span>
        <span className="home-show__transfer-balance tabular">Balance after: Rs 3,376,889.60</span>
      </div>
      <button
        type="button"
        onClick={() => setSent(true)}
        className="home-show__send"
      >
        {sent ? (
          <>
            <Check className="home-icon home-icon--sm" aria-hidden />
            Sent to {recipient} · demo only
          </>
        ) : (
          <>
            Review transfer
            <Send className="home-icon home-icon--xs" aria-hidden />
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
    chart1: "home-show__segment--chart1",
    chart2: "home-show__segment--chart2",
    chart3: "home-show__segment--chart3",
    chart4: "home-show__segment--chart4",
    chart5: "home-show__segment--chart5",
    chart6: "home-show__segment--chart6",
  };
  const toneBg = {
    chart1: "home-show__legend-dot--chart1",
    chart2: "home-show__legend-dot--chart2",
    chart3: "home-show__legend-dot--chart3",
    chart4: "home-show__legend-dot--chart4",
    chart5: "home-show__legend-dot--chart5",
    chart6: "home-show__legend-dot--chart6",
  };
  let offset = 0;

  const max = Math.max(...monthlyCashflow.slice(-6).map((m) => Math.max(m.income, m.expenses)));

  return (
    <div className="home-show__stack">
      <PanelShell
        title="Spending mix"
        action={<span className="home-show__card-note">December</span>}
      >
        <div className="home-show__mix">
          <div className="home-show__donut">
            <svg viewBox="0 0 80 80" className="home-show__donut-svg" aria-hidden>
              <circle cx="40" cy="40" r="34" fill="none" strokeWidth="8" className="home-show__donut-track" />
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
                    className={`home-show__segment ${toneClass[segment.tone]}`}
                  />
                );
                offset += length;
                return el;
              })}
            </svg>
            <div className="home-show__donut-center">
              <span className="home-show__donut-value tabular">Rs 1.1M</span>
              <span className="home-show__donut-label">spent</span>
            </div>
          </div>
          <ul className="home-show__legend">
            {segments.map((segment) => (
              <li key={segment.category} className="home-show__legend-item">
                <span className="home-show__legend-name">
                  <span className={`home-show__legend-dot ${toneBg[segment.tone]}`} />
                  {segment.category}
                </span>
                <span className="home-show__legend-value tabular">
                  {Math.round((segment.value / total) * 100)}%
                </span>
              </li>
            ))}
          </ul>
        </div>
      </PanelShell>

      <PanelShell
        title="Income vs expenses"
        action={<span className="home-show__card-note">Last 6 months</span>}
      >
        <div className="home-show__chart">
          {monthlyCashflow.slice(-6).map((month) => (
            <div key={month.month} className="home-show__column">
              <div className="home-show__bars">
                <motion.span
                  initial={{ height: 0 }}
                  whileInView={{ height: `${(month.income / max) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, ease: EASE }}
                  className="home-show__bar home-show__bar--income"
                  title="Income"
                />
                <motion.span
                  initial={{ height: 0 }}
                  whileInView={{ height: `${(month.expenses / max) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
                  className="home-show__bar home-show__bar--expenses"
                  title="Expenses"
                />
              </div>
              <span className="home-show__month">{formatMonth(month.month)}</span>
            </div>
          ))}
        </div>
      </PanelShell>
    </div>
  );
}
