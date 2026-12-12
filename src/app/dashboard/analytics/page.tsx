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
  "dash-dot--chart3",
  "dash-dot--chart5",
  "dash-dot--chart1",
  "dash-dot--chart4",
  "dash-dot--chart6",
  "dash-dot--chart2",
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
    <div className="dash-analytics">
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
              <Download className="dash-btn-icon" aria-hidden />
              Export
            </Button>
          </>
        }
      />

      <div className="dash-stat-grid">
        {[
          {
            label: "Income",
            value: formatCurrency(income, true),
            note: `${data.length} months`,
            icon: ArrowDownLeft,
            tone: "dash-tone--positive",
          },
          {
            label: "Expenses",
            value: formatCurrency(expenses, true),
            note: `Avg ${formatCurrency(avgSpend, true)} / month`,
            icon: ArrowUpRight,
            tone: "dash-tone--ink",
          },
          {
            label: "Net flow",
            value: formatCurrency(net, true),
            note: "Saved, not spent",
            icon: TrendingUp,
            tone: "dash-tone--positive",
          },
          {
            label: "Savings rate",
            value: `${savingsRate}%`,
            note: "of income kept",
            icon: Sparkles,
            tone: "dash-tone--accent",
          },
        ].map((item) => (
          <div key={item.label} className="dash-stat">
            <div className="dash-stat__head">
              <p className="dash-stat__label">{item.label}</p>
              <item.icon className={`dash-stat__icon ${item.tone}`} aria-hidden />
            </div>
            <p className={`dash-stat__value tabular ${item.tone}`}>
              {item.value}
            </p>
            <p className="dash-stat__note">{item.note}</p>
          </div>
        ))}
      </div>

      <div className="dash-analytics__row">
        <section className="dash-card dash-card--pad dash-span-8">
          <div className="dash-card__row">
            <div>
              <h2 className="dash-card__title">
                {view === "bars" ? "Income vs expenses" : "Cashflow trend"}
              </h2>
              <p className="dash-card__desc">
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
          <div className="dash-chart">
            {view === "bars" ? (
              <MonthlyBars data={data} height={300} />
            ) : (
              <CashflowChart data={data} height={300} />
            )}
          </div>
          <div className="dash-legend">
            <span className="dash-legend__item">
              <span className="dash-legend__dot dash-legend__dot--accent" aria-hidden />
              Income
            </span>
            <span className="dash-legend__item">
              <span className="dash-legend__dot dash-legend__dot--chart6" aria-hidden />
              Expenses
            </span>
            <span className="dash-legend__stamp tabular">
              Net {formatCurrency(net, true)}
            </span>
          </div>
        </section>

        <section className="dash-card dash-card--pad dash-span-4">
          <div className="dash-card__row">
            <div>
              <h2 className="dash-card__title">Spending mix</h2>
              <p className="dash-card__desc">December 2026</p>
            </div>
            <Badge variant="outline">6 groups</Badge>
          </div>
          <SpendingDonut
            data={spendingByCategory}
            height={196}
            centerLabel="Spent"
            centerValue={formatCurrency(totalSpent, true)}
            className="dash-donut"
          />
          <ul className="dash-spend-list">
            {spendingByCategory.map((item, index) => (
              <li key={item.category} className="dash-spend-list__item">
                <span className={`dash-dot ${legendTones[index]}`} aria-hidden />
                <span className="dash-spend-list__name">{item.category}</span>
                <span className="dash-spend-list__value tabular">
                  {formatCurrency(item.value, true)}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="dash-insight">
        <p className="dash-insight__text">
          <Sparkles className="dash-insight__icon" aria-hidden />
          <span>
            <span className="dash-insight__strong">
              Dining is {dining ? Math.round((dining.spent / dining.limit) * 100) : 0}% of its budget
            </span>{" "}
            with 21 days left this month. At the current pace it will run Rs 10,640
            over by Dec 31.
          </span>
        </p>
      </div>

      <div className="dash-analytics__grid">
        <section className="dash-card dash-card--pad">
          <h2 className="dash-card__title">Top merchants</h2>
          <p className="dash-card__desc">By December spend</p>
          <ul className="dash-merchant-list">
            {topMerchants.map((merchant) => (
              <li key={merchant.name}>
                <div className="dash-merchant__head">
                  <span className="dash-merchant__name">{merchant.name}</span>
                  <span className="dash-merchant__value tabular">
                    {formatCurrency(merchant.amount, true)}
                  </span>
                </div>
                <div className="dash-merchant__track">
                  <div
                    className="dash-merchant__bar"
                    style={{ width: `${(merchant.amount / maxMerchant) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="dash-card dash-card--pad">
          <h2 className="dash-card__title">Weekly rhythm</h2>
          <p className="dash-card__desc">Spend per week, last 5</p>
          <WeeklyBars data={weeklySpend} height={190} className="dash-weekly__chart" />
          <p className="dash-weekly__note">
            Lowest week: Dec 9 · highest: Nov 18
          </p>
        </section>

        <section className="dash-card dash-card--pad dash-analytics__wide">
          <h2 className="dash-card__title">This month, in words</h2>
          <p className="dash-card__desc">Three plain observations</p>
          <ul className="dash-words">
            {[
              "Housing is 43% of spend, the same as last month.",
              "Subscriptions rose Rs 1,120 after the Figma renewal.",
              "You saved 41% of income, up from 34% in November.",
            ].map((line, index) => (
              <li key={line} className="dash-words__item">
                <span className="dash-words__index tabular" aria-hidden>
                  0{index + 1}
                </span>
                {line}
              </li>
            ))}
          </ul>
          <p className="dash-words__note">
            Derived from the sample ledger in this demo.
          </p>
        </section>
      </div>
    </div>
  );
}
