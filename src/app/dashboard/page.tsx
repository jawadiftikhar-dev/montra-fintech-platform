"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  CreditCard,
  Plus,
  Send,
  Snowflake,
  Target,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { CategoryIcon } from "@/components/dashboard/category-icon";
import { Sparkline } from "@/components/charts/sparkline";
import { CashflowChart, SpendingDonut } from "@/components/charts/finance-charts";
import { Tabs } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { accounts, totalBalance } from "@/data/accounts";
import { budgets } from "@/data/budgets";
import { transactions } from "@/data/transactions";
import {
  monthlyCashflow,
  spendingByCategory,
  analyticsSummary,
} from "@/data/analytics";
import { formatCurrency, formatDate, formatMonth } from "@/lib/utils";

const totalSpent = spendingByCategory.reduce((sum, item) => sum + item.value, 0);

const quickActions = [
  { label: "Send money", href: "/dashboard/payments", icon: Send },
  { label: "Add money", href: "/dashboard/accounts", icon: Plus },
  { label: "New budget", href: "/dashboard/budgets", icon: Target },
  { label: "Freeze card", href: "/dashboard/cards", icon: Snowflake },
];

const accountTone: Record<string, string> = {
  lime: "dash-dot--chart1",
  sky: "dash-dot--chart3",
  violet: "dash-dot--chart5",
  sand: "dash-dot--chart4",
};

const spendTone: Record<string, string> = {
  chart1: "dash-dot--chart1",
  chart2: "dash-dot--chart2",
  chart3: "dash-dot--chart3",
  chart4: "dash-dot--chart4",
  chart5: "dash-dot--chart5",
  chart6: "dash-dot--chart6",
};

export default function DashboardPage() {
  const [range, setRange] = useState("6m");
  const recent = transactions.slice(0, 5);

  const chartData = useMemo(
    () =>
      monthlyCashflow
        .slice(range === "6m" ? -6 : -12)
        .map((point) => ({
          label: formatMonth(point.month),
          income: point.income,
          expenses: point.expenses,
        })),
    [range],
  );

  const december = monthlyCashflow[monthlyCashflow.length - 1];
  const net = december.income - december.expenses;

  return (
    <div className="dash-overview">
      <PageHeader
        eyebrow="Thursday, December 10"
        title="Good morning, Jordan."
        description="Here is where December stands so far: cash in, cash out, and what is left to decide."
        actions={
          <>
            <span className="dash-chip">December 2026</span>
            <Link href="/dashboard/payments" className="dash-action-btn">
              <Send className="dash-action-btn__icon" aria-hidden />
              Send money
            </Link>
          </>
        }
      />

      <div className="dash-stat-grid">
        <div className="dash-stat dash-stat--accent">
          <div className="dash-stat__head">
            <p className="dash-stat__label">Total balance</p>
            <Wallet className="dash-stat__icon" aria-hidden />
          </div>
          <p className="dash-stat__value tabular">
            {formatCurrency(totalBalance)}
          </p>
          <div className="dash-stat__foot">
            <span className="dash-stat__trend">
              <TrendingUp className="dash-stat__trend-icon" aria-hidden />
              +2.4% this month
            </span>
            <div className="dash-stat__spark">
              <Sparkline
                values={[58, 62, 60, 68, 64, 72, 69, 78, 74, 84, 80, 92]}
                height={28}
                className="dash-spark-svg"
                stroke="rgb(var(--accent-ink))"
                fill={false}
                strokeWidth={1.5}
                animate={false}
              />
            </div>
          </div>
        </div>

        <div className="dash-stat">
          <div className="dash-stat__head">
            <p className="dash-stat__label">Income · Dec</p>
            <ArrowDownLeft className="dash-stat__icon dash-tone--positive" aria-hidden />
          </div>
          <p className="dash-stat__value tabular">
            {formatCurrency(december.income, true)}
          </p>
          <p className="dash-stat__note">Payroll + one client payment</p>
        </div>

        <div className="dash-stat">
          <div className="dash-stat__head">
            <p className="dash-stat__label">Expenses · Dec</p>
            <ArrowUpRight className="dash-stat__icon" aria-hidden />
          </div>
          <p className="dash-stat__value tabular">
            {formatCurrency(december.expenses, true)}
          </p>
          <div className="dash-stat__progress-row">
            <Progress
              value={december.expenses}
              max={2002000}
              label="Monthly spending plan"
              className="dash-stat__progress"
            />
            <span className="dash-stat__pct tabular">68%</span>
          </div>
        </div>

        <div className="dash-stat">
          <div className="dash-stat__head">
            <p className="dash-stat__label">Saved · Dec</p>
            <Target className="dash-stat__icon dash-tone--accent" aria-hidden />
          </div>
          <p className="dash-stat__value tabular">{formatCurrency(net, true)}</p>
          <p className="dash-stat__note">
            {analyticsSummary.savingsRate}% of income kept
          </p>
        </div>
      </div>

      <div className="dash-section-head">
        <h2 className="dash-section-head__title">Your accounts</h2>
        <Link href="/dashboard/accounts" className="dash-section-head__link">
          Manage
          <ChevronRight className="dash-section-head__icon" aria-hidden />
        </Link>
      </div>
      <div className="dash-account-grid">
        {accounts.map((account) => (
          <Link
            key={account.id}
            href="/dashboard/accounts"
            className="dash-account"
          >
            <div className="dash-account__head">
              <span
                className={`dash-dot ${accountTone[account.tone]}`}
                aria-hidden
              />
              <p className="dash-account__name">{account.name}</p>
              <span className="dash-account__last4 tabular">
                {account.last4}
              </span>
            </div>
            <div className="dash-account__body">
              <div>
                <p className="dash-account__balance tabular">
                  {formatCurrency(account.balance, true)}
                </p>
                <p
                  className={`dash-account__change ${
                    account.change >= 0 ? "dash-tone--positive" : "dash-tone--negative"
                  }`}
                >
                  {account.change >= 0 ? "+" : ""}
                  {account.change}% this month
                </p>
              </div>
              <div className="dash-account__spark">
                <Sparkline
                  values={account.trend}
                  height={32}
                  className="dash-spark-svg"
                  stroke={`rgb(var(--chart-${account.tone === "lime" ? 1 : account.tone === "sky" ? 3 : account.tone === "violet" ? 5 : 4}))`}
                  fill={false}
                  strokeWidth={1.5}
                  animate={false}
                />
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="dash-overview__row">
        <section className="dash-card dash-card--pad dash-span-8">
          <div className="dash-card__row">
            <div>
              <h2 className="dash-card__title">Cashflow</h2>
              <p className="dash-card__desc">Income against expenses, by month</p>
            </div>
            <Tabs
              ariaLabel="Cashflow range"
              variant="pill"
              tabs={[
                { id: "6m", label: "6M" },
                { id: "12m", label: "12M" },
              ]}
              value={range}
              onChange={setRange}
            />
          </div>
          <div className="dash-chart">
            <CashflowChart data={chartData} height={248} />
          </div>
          <div className="dash-legend">
            <span className="dash-legend__item">
              <span
                className="dash-legend__dot dash-legend__dot--accent"
                aria-hidden
              />
              Income
            </span>
            <span className="dash-legend__item">
              <span
                className="dash-legend__dot dash-legend__dot--chart6"
                aria-hidden
              />
              Expenses
            </span>
            <span className="dash-legend__stamp">Updated Dec 10, 09:42 PKT</span>
          </div>
        </section>

        <section className="dash-card dash-card--pad dash-span-4">
          <div className="dash-card__row">
            <div>
              <h2 className="dash-card__title">Where it went</h2>
              <p className="dash-card__desc">December spending</p>
            </div>
            <Badge variant="outline">6 categories</Badge>
          </div>
          <SpendingDonut
            data={spendingByCategory}
            height={188}
            centerLabel="Spent"
            centerValue={formatCurrency(totalSpent, true)}
            className="dash-donut"
          />
          <ul className="dash-spend-list">
            {spendingByCategory.slice(0, 4).map((item) => (
              <li key={item.category} className="dash-spend-list__item">
                <span
                  className={`dash-dot ${spendTone[item.tone]}`}
                  aria-hidden
                />
                <span className="dash-spend-list__name">{item.category}</span>
                <span className="dash-spend-list__value tabular">
                  {formatCurrency(item.value, true)}
                </span>
                <span className="dash-spend-list__pct tabular">
                  {Math.round((item.value / totalSpent) * 100)}%
                </span>
              </li>
            ))}
          </ul>
          <Link href="/dashboard/analytics" className="dash-inline-link">
            <span className="dash-inline-link__label">Full analytics</span>
            <ArrowRight className="dash-inline-link__icon" aria-hidden />
          </Link>
        </section>
      </div>

      <div className="dash-overview__row">
        <section className="dash-card dash-span-7">
          <div className="dash-card__bar">
            <div>
              <h2 className="dash-card__title">Recent activity</h2>
              <p className="dash-card__desc">Across all accounts</p>
            </div>
            <Link href="/dashboard/transactions" className="dash-card__link">
              View all
              <ArrowRight className="dash-card__link-icon" aria-hidden />
            </Link>
          </div>
          <ul className="dash-activity">
            {recent.map((tx) => (
              <li key={tx.id} className="dash-activity__item">
                <CategoryIcon category={tx.category} />
                <div className="dash-activity__body">
                  <p className="dash-activity__merchant">{tx.merchant}</p>
                  <p className="dash-activity__meta">
                    {tx.category} · {formatDate(tx.date)}
                  </p>
                </div>
                <div className="dash-activity__amount-col">
                  <p
                    className={`dash-activity__amount tabular ${
                      tx.amount > 0 ? "dash-tone--positive" : ""
                    }`}
                  >
                    {tx.amount > 0 ? "+" : "−"}
                    {formatCurrency(Math.abs(tx.amount))}
                  </p>
                  <p className="dash-activity__method">{tx.method}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <div className="dash-side-stack dash-span-5">
          <section className="dash-card dash-card--pad">
            <h2 className="dash-card__title">Quick actions</h2>
            <div className="dash-quick-grid">
              {quickActions.map((action) => (
                <Link
                  key={action.label}
                  href={action.href}
                  className="dash-quick"
                >
                  <span className="dash-quick__top">
                    <action.icon className="dash-quick__icon" aria-hidden />
                    <ArrowUpRight className="dash-quick__arrow" aria-hidden />
                  </span>
                  <span className="dash-quick__label">{action.label}</span>
                </Link>
              ))}
            </div>
          </section>

          <section className="dash-card dash-card--pad dash-card--grow">
            <div className="dash-card__row dash-card__row--center">
              <h2 className="dash-card__title">Budgets</h2>
              <Link
                href="/dashboard/budgets"
                className="dash-card__link dash-card__link--plain"
              >
                Manage
              </Link>
            </div>
            <ul className="dash-budget-list">
              {budgets.slice(0, 3).map((budget) => {
                const pct = Math.round((budget.spent / budget.limit) * 100);
                const remaining = budget.limit - budget.spent;
                return (
                  <li key={budget.id}>
                    <div className="dash-budget__head">
                      <span className="dash-budget__name">{budget.name}</span>
                      <span className="dash-budget__left tabular">
                        {formatCurrency(remaining, true)} left
                      </span>
                    </div>
                    <Progress
                      value={budget.spent}
                      max={budget.limit}
                      label={`${budget.name} budget`}
                      tone={pct > 90 ? "negative" : "accent"}
                      className="dash-budget__progress"
                    />
                  </li>
                );
              })}
            </ul>
            <div className="dash-budget__foot">
              <CreditCard className="dash-budget__foot-icon" aria-hidden />
              3 cards · 1 frozen
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
