"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  Download,
  Landmark,
  Lock,
  Send,
  ShieldCheck,
} from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { CategoryIcon } from "@/components/dashboard/category-icon";
import { Sparkline } from "@/components/charts/sparkline";
import { BalanceLine } from "@/components/charts/finance-charts";
import { Tabs } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { accounts, accountTypeLabels, totalBalance } from "@/data/accounts";
import { transactions } from "@/data/transactions";
import { formatCurrency, formatDate } from "@/lib/utils";
import { downloadCsv } from "@/lib/download";

const toneDot: Record<string, string> = {
  lime: "bg-chart1",
  sky: "bg-chart3",
  violet: "bg-chart5",
  sand: "bg-chart4",
};

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function AccountsPage() {
  const [selectedId, setSelectedId] = useState(accounts[0].id);
  const [tab, setTab] = useState("activity");
  const { toast } = useToast();

  const selected = accounts.find((account) => account.id === selectedId) ?? accounts[0];

  const accountTransactions = useMemo(
    () =>
      transactions
        .filter((tx) => tx.accountId === selected.id)
        .slice(0, 7),
    [selected.id],
  );

  const series = useMemo(
    () =>
      selected.trend.map((value, index) => ({
        label: months[index],
        value: Math.round(selected.balance * (0.8 + (value / 100) * 0.24)),
      })),
    [selected],
  );

  function exportAccount() {
    downloadCsv(`${selected.name.toLowerCase().replace(/\s+/g, "-")}-activity.csv`, [
      ["Date", "Merchant", "Category", "Amount", "Status", "Method"],
      ...transactions
        .filter((tx) => tx.accountId === selected.id)
        .map((tx) => [
          tx.date,
          tx.merchant,
          tx.category,
          tx.amount.toFixed(2),
          tx.status,
          tx.method,
        ]),
    ]);
    toast({
      title: "Statement exported",
      description: `${selected.name} activity downloaded as CSV.`,
    });
  }

  return (
    <div>
      <PageHeader
        eyebrow="Money in one place"
        title="Accounts"
        description="Four accounts, one reconciled view. Select an account to see its activity and details."
        actions={
          <>
            <Button variant="outline" size="sm" onClick={exportAccount}>
              <Download className="h-3.5 w-3.5" aria-hidden />
              Export
            </Button>
            <Link
              href="/dashboard/payments"
              className="inline-flex h-9 items-center gap-1.5 rounded-pill bg-accent px-4 text-xs font-semibold text-accent-ink transition-[background-color,transform] hover:bg-accent-strong active:scale-[0.98]"
            >
              <Send className="h-3.5 w-3.5" aria-hidden />
              Transfer
            </Link>
          </>
        }
      />

      <div className="grid gap-3 xl:grid-cols-12">
        <div className="min-w-0 xl:col-span-4">
          <div className="flex items-center justify-between pb-3">
            <h2 className="font-display text-sm font-semibold tracking-tight">
              All accounts
            </h2>
            <span className="text-[0.625rem] tabular text-muted">
              {formatCurrency(totalBalance, true)} total
            </span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar xl:flex-col xl:overflow-visible">
            {accounts.map((account) => {
              const active = account.id === selected.id;
              return (
                <button
                  key={account.id}
                  type="button"
                  onClick={() => setSelectedId(account.id)}
                  aria-pressed={active}
                  className={`group min-w-[15rem] flex-1 rounded-lg border p-4 text-left transition-[border-color,background-color] xl:min-w-0 ${
                    active
                      ? "border-accent/60 bg-surface shadow-soft"
                      : "border-line bg-surface/60 hover:border-ink/20 hover:bg-surface"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className={`h-1.5 w-1.5 rounded-full ${toneDot[account.tone]}`} aria-hidden />
                    <span className="truncate text-[0.6875rem] font-medium">
                      {account.name}
                    </span>
                    <span className="ml-auto text-[0.5625rem] uppercase tracking-wider text-muted">
                      {accountTypeLabels[account.type]}
                    </span>
                  </div>
                  <div className="mt-3 flex items-end justify-between gap-2">
                    <div>
                      <p className="font-display text-lg font-semibold tracking-[-0.03em] tabular">
                        {formatCurrency(account.balance, true)}
                      </p>
                      <p
                        className={`mt-0.5 text-[0.5625rem] font-medium ${
                          account.change >= 0 ? "text-positive" : "text-negative"
                        }`}
                      >
                        {account.change >= 0 ? "+" : ""}
                        {account.change}% this month
                      </p>
                    </div>
                    <div className="h-7 w-14 opacity-70">
                      <Sparkline
                        values={account.trend}
                        height={28}
                        className="h-full w-full"
                        stroke="rgb(var(--accent))"
                        fill={false}
                        strokeWidth={1.5}
                        animate={false}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-3 rounded-lg border border-line bg-surface p-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-3.5 w-3.5 text-muted" aria-hidden />
              <p className="text-[0.6875rem] font-medium">All accounts verified</p>
            </div>
            <p className="mt-1.5 text-[0.625rem] leading-relaxed text-muted">
              Balances are illustrative demo data. No external institution is
              connected in this concept.
            </p>
          </div>
        </div>

        <section className="min-w-0 rounded-lg border border-line bg-surface xl:col-span-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line p-5">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display text-base font-semibold tracking-tight">
                  {selected.name}
                </h2>
                <Badge variant="outline">{accountTypeLabels[selected.type]}</Badge>
              </div>
              <p className="mt-0.5 text-[0.6875rem] text-muted">
                {selected.institution} · •••• {selected.last4} · USD
              </p>
            </div>
            <div className="text-right">
              <p className="font-display text-2xl font-semibold tracking-[-0.04em] tabular">
                {formatCurrency(selected.balance)}
              </p>
              <p className="text-[0.625rem] text-muted">
                {formatCurrency(selected.available)} available
              </p>
            </div>
          </div>

          <div className="px-5 pt-4">
            <Tabs
              ariaLabel="Account detail views"
              variant="underline"
              tabs={[
                { id: "activity", label: "Activity" },
                { id: "details", label: "Details" },
              ]}
              value={tab}
              onChange={setTab}
            />
          </div>

          {tab === "activity" ? (
            <div className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-[0.6875rem] font-medium">Balance, last 12 months</p>
                <span className="inline-flex items-center gap-1 text-[0.625rem] font-medium text-positive">
                  <ArrowUpRight className="h-3 w-3" aria-hidden />
                  {selected.change}%
                </span>
              </div>
              <BalanceLine data={series} height={190} className="mt-2" />

              <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                <h3 className="font-display text-[0.8125rem] font-semibold">
                  Recent activity
                </h3>
                <Link
                  href="/dashboard/transactions"
                  className="inline-flex items-center gap-1 text-[0.625rem] font-medium text-muted transition-colors hover:text-ink"
                >
                  All transactions
                  <ArrowRight className="h-3 w-3" aria-hidden />
                </Link>
              </div>
              {accountTransactions.length === 0 ? (
                <p className="py-8 text-center text-xs text-muted">
                  No activity on this account yet.
                </p>
              ) : (
                <ul className="mt-2 divide-y divide-line/70">
                  {accountTransactions.map((tx) => (
                    <li key={tx.id} className="flex items-center gap-3 py-2.5">
                      <CategoryIcon category={tx.category} size="sm" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[0.75rem] font-medium">
                          {tx.merchant}
                        </p>
                        <p className="text-[0.5625rem] text-muted">
                          {tx.category} · {formatDate(tx.date)}
                        </p>
                      </div>
                      <span
                        className={`text-[0.75rem] font-semibold tabular ${
                          tx.amount > 0 ? "text-positive" : "text-ink"
                        }`}
                      >
                        {tx.amount > 0 ? "+" : "−"}
                        {formatCurrency(Math.abs(tx.amount))}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : (
            <div className="p-5">
              <dl className="grid gap-x-8 gap-y-0 sm:grid-cols-2">
                {[
                  ["Account holder", "Jordan Ellis"],
                  ["Account type", accountTypeLabels[selected.type]],
                  ["Account number", `•••• •••• ${selected.last4}`],
                  ["Routing number", "•••• 0221"],
                  ["Currency", "USD"],
                  ["Status", "Active"],
                  ["Opened", "March 2021"],
                  ["Monthly limit", formatCurrency(selected.type === "business" ? 12000 : 5000, true)],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-baseline justify-between border-b border-line/70 py-3 text-[0.75rem]">
                    <dt className="text-muted">{label}</dt>
                    <dd className="font-medium tabular">{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                <div className="flex items-start gap-2.5 rounded-md border border-line bg-bg/50 p-3.5">
                  <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted" aria-hidden />
                  <div>
                    <p className="text-[0.6875rem] font-medium">Details are protected</p>
                    <p className="mt-0.5 text-[0.625rem] leading-relaxed text-muted">
                      Full numbers require re-authentication in the product.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 rounded-md border border-line bg-bg/50 p-3.5">
                  <Landmark className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted" aria-hidden />
                  <div>
                    <p className="text-[0.6875rem] font-medium">No external link</p>
                    <p className="mt-0.5 text-[0.625rem] leading-relaxed text-muted">
                      This demo account does not connect to a real bank.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <Button variant="outline" size="sm" onClick={exportAccount}>
                  <Download className="h-3.5 w-3.5" aria-hidden />
                  Download statement
                </Button>
                <Link
                  href="/dashboard/payments"
                  className="inline-flex h-9 items-center gap-1.5 rounded-pill border border-line px-4 text-xs font-medium transition-colors hover:bg-raised"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden />
                  Move money
                </Link>
              </div>
              <p className="mt-4 flex items-center gap-1.5 text-[0.5625rem] text-muted">
                <ArrowDownLeft className="h-2.5 w-2.5" aria-hidden />
                Last reconciled today at 09:42 PT
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
