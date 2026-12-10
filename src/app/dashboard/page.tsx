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
  lime: "bg-chart1",
  sky: "bg-chart3",
  violet: "bg-chart5",
  sand: "bg-chart4",
};

const spendTone: Record<string, string> = {
  chart1: "bg-chart1",
  chart2: "bg-chart2",
  chart3: "bg-chart3",
  chart4: "bg-chart4",
  chart5: "bg-chart5",
  chart6: "bg-chart6",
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
    <div>
      <PageHeader
        eyebrow="Thursday, December 10"
        title="Good morning, Jordan."
        description="Here is where December stands so far: cash in, cash out, and what is left to decide."
        actions={
          <>
            <span className="inline-flex h-9 items-center gap-1.5 rounded-pill border border-line bg-surface px-3.5 text-xs text-muted">
              December 2026
            </span>
            <Link
              href="/dashboard/payments"
              className="inline-flex h-9 items-center gap-1.5 rounded-pill bg-accent px-4 text-xs font-semibold text-accent-ink transition-[background-color,transform] hover:bg-accent-strong active:scale-[0.98]"
            >
              <Send className="h-3.5 w-3.5" aria-hidden />
              Send money
            </Link>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <div className="relative overflow-hidden rounded-lg bg-accent p-5 text-accent-ink">
          <div className="flex items-center justify-between">
            <p className="text-[0.6875rem] font-medium uppercase tracking-[0.1em] text-accent-ink/80">
              Total balance
            </p>
            <Wallet className="h-4 w-4 text-accent-ink/80" aria-hidden />
          </div>
          <p className="mt-3 font-display text-[1.75rem] font-semibold leading-none tracking-[-0.04em] tabular">
            {formatCurrency(totalBalance)}
          </p>
          <div className="mt-4 flex items-end justify-between gap-4">
            <span className="inline-flex items-center gap-1 text-[0.6875rem] font-medium">
              <TrendingUp className="h-3 w-3" aria-hidden />
              +2.4% this month
            </span>
            <div className="h-7 w-24 opacity-70">
              <Sparkline
                values={[58, 62, 60, 68, 64, 72, 69, 78, 74, 84, 80, 92]}
                height={28}
                className="h-full w-full"
                stroke="rgb(var(--accent-ink))"
                fill={false}
                strokeWidth={1.5}
                animate={false}
              />
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-line bg-surface p-5">
          <div className="flex items-center justify-between">
            <p className="text-[0.6875rem] font-medium uppercase tracking-[0.1em] text-muted">
              Income · Dec
            </p>
            <ArrowDownLeft className="h-4 w-4 text-positive" aria-hidden />
          </div>
          <p className="mt-3 font-display text-[1.75rem] font-semibold leading-none tracking-[-0.04em] tabular">
            {formatCurrency(december.income, true)}
          </p>
          <p className="mt-4 text-[0.6875rem] text-muted">
            Payroll + one client payment
          </p>
        </div>

        <div className="rounded-lg border border-line bg-surface p-5">
          <div className="flex items-center justify-between">
            <p className="text-[0.6875rem] font-medium uppercase tracking-[0.1em] text-muted">
              Expenses · Dec
            </p>
            <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden />
          </div>
          <p className="mt-3 font-display text-[1.75rem] font-semibold leading-none tracking-[-0.04em] tabular">
            {formatCurrency(december.expenses, true)}
          </p>
          <div className="mt-4 flex items-center gap-2">
            <Progress value={december.expenses} max={7150} label="Monthly spending plan" className="flex-1" />
            <span className="text-[0.625rem] tabular text-muted">68%</span>
          </div>
        </div>

        <div className="rounded-lg border border-line bg-surface p-5">
          <div className="flex items-center justify-between">
            <p className="text-[0.6875rem] font-medium uppercase tracking-[0.1em] text-muted">
              Saved · Dec
            </p>
            <Target className="h-4 w-4 text-accent-text" aria-hidden />
          </div>
          <p className="mt-3 font-display text-[1.75rem] font-semibold leading-none tracking-[-0.04em] tabular">
            {formatCurrency(net, true)}
          </p>
          <p className="mt-4 text-[0.6875rem] text-muted">
            {analyticsSummary.savingsRate}% of income kept
          </p>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <h2 className="font-display text-sm font-semibold tracking-tight">Your accounts</h2>
        <Link
          href="/dashboard/accounts"
          className="inline-flex items-center gap-1 text-[0.6875rem] font-medium text-muted transition-colors hover:text-ink"
        >
          Manage
          <ChevronRight className="h-3 w-3" aria-hidden />
        </Link>
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {accounts.map((account) => (
          <Link
            key={account.id}
            href="/dashboard/accounts"
            className="group rounded-lg border border-line bg-surface p-4 transition-colors hover:border-ink/20"
          >
            <div className="flex items-center gap-2">
              <span className={`h-1.5 w-1.5 rounded-full ${accountTone[account.tone]}`} aria-hidden />
              <p className="truncate text-[0.6875rem] font-medium">{account.name}</p>
              <span className="ml-auto text-[0.5625rem] tabular text-muted">
                {account.last4}
              </span>
            </div>
            <div className="mt-3 flex items-end justify-between gap-2">
              <div>
                <p className="font-display text-lg font-semibold tracking-[-0.03em] tabular">
                  {formatCurrency(account.balance, true)}
                </p>
                <p className={`mt-0.5 text-[0.5625rem] font-medium ${account.change >= 0 ? "text-positive" : "text-negative"}`}>
                  {account.change >= 0 ? "+" : ""}
                  {account.change}% this month
                </p>
              </div>
              <div className="h-8 w-16 opacity-80">
                <Sparkline
                  values={account.trend}
                  height={32}
                  className="h-full w-full"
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

      <div className="mt-6 grid gap-3 xl:grid-cols-12">
        <section className="rounded-lg border border-line bg-surface p-5 xl:col-span-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-sm font-semibold tracking-tight">
                Cashflow
              </h2>
              <p className="mt-0.5 text-[0.6875rem] text-muted">
                Income against expenses, by month
              </p>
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
          <div className="mt-5">
            <CashflowChart data={chartData} height={248} />
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-4 border-t border-line pt-3 text-[0.625rem] text-muted">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
              Income
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-chart6" aria-hidden />
              Expenses
            </span>
            <span className="ml-auto">Updated Dec 10, 09:42 PT</span>
          </div>
        </section>

        <section className="rounded-lg border border-line bg-surface p-5 xl:col-span-4">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="font-display text-sm font-semibold tracking-tight">
                Where it went
              </h2>
              <p className="mt-0.5 text-[0.6875rem] text-muted">December spending</p>
            </div>
            <Badge variant="outline">6 categories</Badge>
          </div>
          <SpendingDonut
            data={spendingByCategory}
            height={188}
            centerLabel="Spent"
            centerValue={formatCurrency(totalSpent, true)}
            className="mt-4"
          />
          <ul className="mt-4 space-y-2 border-t border-line pt-4">
            {spendingByCategory.slice(0, 4).map((item) => (
              <li key={item.category} className="flex items-center gap-2 text-[0.6875rem]">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${spendTone[item.tone]}`}
                  aria-hidden
                />
                <span className="text-muted">{item.category}</span>
                <span className="ml-auto font-medium tabular">
                  {formatCurrency(item.value, true)}
                </span>
                <span className="w-8 text-right text-[0.5625rem] tabular text-muted">
                  {Math.round((item.value / totalSpent) * 100)}%
                </span>
              </li>
            ))}
          </ul>
          <Link
            href="/dashboard/analytics"
            className="mt-4 inline-flex items-center gap-1 text-[0.6875rem] font-medium text-ink"
          >
            <span className="link-underline">Full analytics</span>
            <ArrowRight className="h-3 w-3" aria-hidden />
          </Link>
        </section>
      </div>

      <div className="mt-6 grid gap-3 xl:grid-cols-12">
        <section className="rounded-lg border border-line bg-surface xl:col-span-7">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <div>
              <h2 className="font-display text-sm font-semibold tracking-tight">
                Recent activity
              </h2>
              <p className="mt-0.5 text-[0.6875rem] text-muted">Across all accounts</p>
            </div>
            <Link
              href="/dashboard/transactions"
              className="inline-flex items-center gap-1 text-[0.6875rem] font-medium text-muted transition-colors hover:text-ink"
            >
              View all
              <ArrowRight className="h-3 w-3" aria-hidden />
            </Link>
          </div>
          <ul className="divide-y divide-line/70">
            {recent.map((tx) => (
              <li key={tx.id} className="flex items-center gap-3 px-5 py-3">
                <CategoryIcon category={tx.category} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[0.8125rem] font-medium">{tx.merchant}</p>
                  <p className="text-[0.625rem] text-muted">
                    {tx.category} · {formatDate(tx.date)}
                  </p>
                </div>
                <div className="text-right">
                  <p className={`text-[0.8125rem] font-semibold tabular ${tx.amount > 0 ? "text-positive" : "text-ink"}`}>
                    {tx.amount > 0 ? "+" : "−"}
                    {formatCurrency(Math.abs(tx.amount))}
                  </p>
                  <p className="text-[0.5625rem] text-muted">{tx.method}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <div className="flex flex-col gap-3 xl:col-span-5">
          <section className="rounded-lg border border-line bg-surface p-5">
            <h2 className="font-display text-sm font-semibold tracking-tight">
              Quick actions
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {quickActions.map((action) => (
                <Link
                  key={action.label}
                  href={action.href}
                  className="group flex flex-col justify-between rounded-md border border-line bg-bg/40 p-3.5 transition-colors hover:border-ink/20 hover:bg-raised/60"
                >
                  <div className="flex items-center justify-between">
                    <action.icon className="h-4 w-4 text-muted transition-colors group-hover:text-ink" aria-hidden />
                    <ArrowUpRight className="h-3 w-3 text-muted/50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                  </div>
                  <span className="mt-6 text-[0.6875rem] font-medium">{action.label}</span>
                </Link>
              ))}
            </div>
          </section>

          <section className="flex-1 rounded-lg border border-line bg-surface p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-semibold tracking-tight">
                Budgets
              </h2>
              <Link
                href="/dashboard/budgets"
                className="text-[0.625rem] font-medium text-muted transition-colors hover:text-ink"
              >
                Manage
              </Link>
            </div>
            <ul className="mt-4 space-y-4">
              {budgets.slice(0, 3).map((budget) => {
                const pct = Math.round((budget.spent / budget.limit) * 100);
                const remaining = budget.limit - budget.spent;
                return (
                  <li key={budget.id}>
                    <div className="flex items-center justify-between text-[0.6875rem]">
                      <span className="font-medium">{budget.name}</span>
                      <span className="tabular text-muted">
                        {formatCurrency(remaining, true)} left
                      </span>
                    </div>
                    <Progress
                      value={budget.spent}
                      max={budget.limit}
                      label={`${budget.name} budget`}
                      tone={pct > 90 ? "negative" : "accent"}
                      className="mt-1.5"
                    />
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 flex items-center gap-2 border-t border-line pt-3 text-[0.625rem] text-muted">
              <CreditCard className="h-3 w-3" aria-hidden />
              3 cards · 1 frozen
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
