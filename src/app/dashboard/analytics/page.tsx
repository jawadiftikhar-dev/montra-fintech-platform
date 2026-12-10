"use client";

import { useMemo, useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Download,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import {
  CashflowChart,
  MonthlyBars,
  SpendingDonut,
  WeeklyBars,
} from "@/components/charts/finance-charts";
import { Tabs } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import {
  monthlyCashflow,
  spendingByCategory,
  topMerchants,
  weeklySpend,
} from "@/data/analytics";
import { budgets } from "@/data/budgets";
import { formatCurrency, formatMonth } from "@/lib/utils";
import { downloadCsv } from "@/lib/download";

const totalSpent = spendingByCategory.reduce((sum, item) => sum + item.value, 0);
const dining = budgets.find((budget) => budget.category === "Dining");
const legendTones = [
  "bg-chart3",
  "bg-chart5",
  "bg-chart1",
  "bg-chart4",
  "bg-chart6",
  "bg-chart2",
];

export default function AnalyticsPage() {
  const { toast } = useToast();
  const [range, setRange] = useState("6m");
  const [view, setView] = useState("bars");

  const data = useMemo(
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

  const income = data.reduce((sum, point) => sum + point.income, 0);
  const expenses = data.reduce((sum, point) => sum + point.expenses, 0);
  const net = income - expenses;
  const savingsRate = Math.round((net / income) * 100);
  const avgSpend = Math.round(expenses / data.length);
  const maxMerchant = Math.max(...topMerchants.map((merchant) => merchant.amount));

  function exportReport() {
    downloadCsv("montra-analytics.csv", [
      ["Month", "Income", "Expenses", "Net"],
      ...data.map((point) => [
        point.label,
        point.income,
        point.expenses,
        point.income - point.expenses,
      ]),
    ]);
    toast({
      title: "Report exported",
      description: `${data.length} months of cashflow downloaded as CSV.`,
    });
  }

  return (
    <div>
      <PageHeader
        eyebrow="Answers, not more charts"
        title="Analytics"
        description="Where the money went, whether it is normal for you, and what happens next if nothing changes."
        actions={
          <>
            <Tabs
              ariaLabel="Analytics range"
              tabs={[
                { id: "6m", label: "6 months" },
                { id: "12m", label: "12 months" },
              ]}
              value={range}
              onChange={setRange}
            />
            <Button variant="outline" size="sm" onClick={exportReport}>
              <Download className="h-3.5 w-3.5" aria-hidden />
              Export
            </Button>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Income",
            value: formatCurrency(income, true),
            note: `${data.length} months`,
            icon: ArrowDownLeft,
            tone: "text-positive",
          },
          {
            label: "Expenses",
            value: formatCurrency(expenses, true),
            note: `Avg ${formatCurrency(avgSpend, true)} / month`,
            icon: ArrowUpRight,
            tone: "text-ink",
          },
          {
            label: "Net flow",
            value: formatCurrency(net, true),
            note: "Saved, not spent",
            icon: TrendingUp,
            tone: "text-positive",
          },
          {
            label: "Savings rate",
            value: `${savingsRate}%`,
            note: "of income kept",
            icon: Sparkles,
            tone: "text-accent-text",
          },
        ].map((item) => (
          <div key={item.label} className="rounded-lg border border-line bg-surface p-5">
            <div className="flex items-center justify-between">
              <p className="text-[0.625rem] font-medium uppercase tracking-[0.1em] text-muted">
                {item.label}
              </p>
              <item.icon className={`h-3.5 w-3.5 ${item.tone}`} aria-hidden />
            </div>
            <p className={`mt-2.5 font-display text-2xl font-semibold tracking-[-0.04em] tabular ${item.tone}`}>
              {item.value}
            </p>
            <p className="mt-1 text-[0.625rem] text-muted">{item.note}</p>
          </div>
        ))}
      </div>

      <div className="mt-3 grid gap-3 xl:grid-cols-12">
        <section className="rounded-lg border border-line bg-surface p-5 xl:col-span-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-sm font-semibold tracking-tight">
                {view === "bars" ? "Income vs expenses" : "Cashflow trend"}
              </h2>
              <p className="mt-0.5 text-[0.6875rem] text-muted">
                {range === "6m" ? "Last 6 months" : "Last 12 months"} ·{" "}
                {formatCurrency(net, true)} net
              </p>
            </div>
            <Tabs
              ariaLabel="Chart style"
              tabs={[
                { id: "bars", label: "Bars" },
                { id: "trend", label: "Flow" },
              ]}
              value={view}
              onChange={setView}
            />
          </div>
          <div className="mt-5">
            {view === "bars" ? (
              <MonthlyBars data={data} height={300} />
            ) : (
              <CashflowChart data={data} height={300} />
            )}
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
            <span className="ml-auto tabular">Net {formatCurrency(net, true)}</span>
          </div>
        </section>

        <section className="rounded-lg border border-line bg-surface p-5 xl:col-span-4">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="font-display text-sm font-semibold tracking-tight">
                Spending mix
              </h2>
              <p className="mt-0.5 text-[0.6875rem] text-muted">December 2026</p>
            </div>
            <Badge variant="outline">6 groups</Badge>
          </div>
          <SpendingDonut
            data={spendingByCategory}
            height={196}
            centerLabel="Spent"
            centerValue={formatCurrency(totalSpent, true)}
            className="mt-4"
          />
          <ul className="mt-3 space-y-2 border-t border-line pt-4">
            {spendingByCategory.map((item, index) => (
              <li key={item.category} className="flex items-center gap-2 text-[0.6875rem]">
                <span className={`h-1.5 w-1.5 rounded-full ${legendTones[index]}`} aria-hidden />
                <span className="text-muted">{item.category}</span>
                <span className="ml-auto font-medium tabular">
                  {formatCurrency(item.value, true)}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-3 rounded-md border border-accent/25 bg-accent/[0.06] px-4 py-3">
        <p className="flex items-start gap-2 text-[0.75rem] leading-relaxed">
          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-text" aria-hidden />
          <span>
            <span className="font-medium">
              Dining is {dining ? Math.round((dining.spent / dining.limit) * 100) : 0}% of its budget
            </span>{" "}
            with 21 days left this month. At the current pace it will run $38
            over by Dec 31.
          </span>
        </p>
      </div>

      <div className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        <section className="rounded-lg border border-line bg-surface p-5">
          <h2 className="font-display text-sm font-semibold tracking-tight">
            Top merchants
          </h2>
          <p className="mt-0.5 text-[0.6875rem] text-muted">By December spend</p>
          <ul className="mt-4 space-y-3.5">
            {topMerchants.map((merchant) => (
              <li key={merchant.name}>
                <div className="flex items-baseline justify-between text-[0.6875rem]">
                  <span className="font-medium">{merchant.name}</span>
                  <span className="tabular text-muted">
                    {formatCurrency(merchant.amount, true)}
                  </span>
                </div>
                <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-raised">
                  <div
                    className="h-full rounded-full bg-accent/70"
                    style={{ width: `${(merchant.amount / maxMerchant) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-lg border border-line bg-surface p-5">
          <h2 className="font-display text-sm font-semibold tracking-tight">
            Weekly rhythm
          </h2>
          <p className="mt-0.5 text-[0.6875rem] text-muted">Spend per week, last 5</p>
          <WeeklyBars data={weeklySpend} height={190} className="mt-5" />
          <p className="mt-2 text-[0.5625rem] text-muted">
            Lowest week: Dec 9 · highest: Nov 18
          </p>
        </section>

        <section className="rounded-lg border border-line bg-surface p-5 md:col-span-2 xl:col-span-1">
          <h2 className="font-display text-sm font-semibold tracking-tight">
            This month, in words
          </h2>
          <p className="mt-0.5 text-[0.6875rem] text-muted">Three plain observations</p>
          <ul className="mt-4 space-y-3">
            {[
              "Housing is 43% of spend, the same as last month.",
              "Subscriptions rose $4 after the Figma renewal.",
              "You saved 41% of income, up from 34% in November.",
            ].map((line, index) => (
              <li
                key={line}
                className="flex gap-2.5 border-b border-line/60 pb-3 text-[0.6875rem] leading-relaxed text-ink/80 last:border-0 last:pb-0"
              >
                <span className="text-[0.5625rem] tabular text-muted" aria-hidden>
                  0{index + 1}
                </span>
                {line}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[0.5625rem] leading-relaxed text-muted">
            Derived from the sample ledger in this demo.
          </p>
        </section>
      </div>
    </div>
  );
}
