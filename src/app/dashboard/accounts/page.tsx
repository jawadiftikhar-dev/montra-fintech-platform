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
  lime: "dash-dot--chart1",
  sky: "dash-dot--chart3",
  violet: "dash-dot--chart5",
  sand: "dash-dot--chart4",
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
              <Download className="dash-btn-icon" aria-hidden />
              Export
            </Button>
            <Link href="/dashboard/payments" className="dash-action-btn">
              <Send className="dash-action-btn__icon" aria-hidden />
              Transfer
            </Link>
          </>
        }
      />

      <div className="dash-accounts-layout">
        <div className="dash-accounts-col">
          <div className="dash-accounts-col__head">
            <h2 className="dash-accounts-col__title">All accounts</h2>
            <span className="dash-accounts-col__total tabular">
              {formatCurrency(totalBalance, true)} total
            </span>
          </div>
          <div className="dash-account-tabs">
            {accounts.map((account) => {
              const active = account.id === selected.id;
              return (
                <button
                  key={account.id}
                  type="button"
                  onClick={() => setSelectedId(account.id)}
                  aria-pressed={active}
                  className="dash-account-tab"
                >
                  <div className="dash-account-tab__head">
                    <span
                      className={`dash-dot ${toneDot[account.tone]}`}
                      aria-hidden
                    />
                    <span className="dash-account-tab__name">
                      {account.name}
                    </span>
                    <span className="dash-account-tab__type">
                      {accountTypeLabels[account.type]}
                    </span>
                  </div>
                  <div className="dash-account-tab__body">
                    <div>
                      <p className="dash-account-tab__balance tabular">
                        {formatCurrency(account.balance, true)}
                      </p>
                      <p
                        className={`dash-account-tab__change ${
                          account.change >= 0 ? "dash-tone--positive" : "dash-tone--negative"
                        }`}
                      >
                        {account.change >= 0 ? "+" : ""}
                        {account.change}% this month
                      </p>
                    </div>
                    <div className="dash-account-tab__spark">
                      <Sparkline
                        values={account.trend}
                        height={28}
                        className="dash-spark-svg"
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

          <div className="dash-verified">
            <div className="dash-verified__head">
              <ShieldCheck className="dash-verified__icon" aria-hidden />
              <p className="dash-verified__title">All accounts verified</p>
            </div>
            <p className="dash-verified__text">
              Balances are illustrative demo data. No external institution is
              connected in this concept.
            </p>
          </div>
        </div>

        <section className="dash-account-detail">
          <div className="dash-account-detail__head">
            <div>
              <div className="dash-account-detail__title-row">
                <h2 className="dash-account-detail__title">
                  {selected.name}
                </h2>
                <Badge variant="outline">{accountTypeLabels[selected.type]}</Badge>
              </div>
              <p className="dash-account-detail__meta">
                {selected.institution} · •••• {selected.last4} · PKR
              </p>
            </div>
            <div className="dash-account-detail__balance">
              <p className="dash-account-detail__balance-value tabular">
                {formatCurrency(selected.balance)}
              </p>
              <p className="dash-account-detail__balance-note">
                {formatCurrency(selected.available)} available
              </p>
            </div>
          </div>

          <div className="dash-account-detail__tabs">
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
            <div className="dash-account-detail__body">
              <div className="dash-balance-head">
                <p className="dash-balance-head__label">Balance, last 12 months</p>
                <span className="dash-balance-head__change">
                  <ArrowUpRight className="dash-balance-head__icon" aria-hidden />
                  {selected.change}%
                </span>
              </div>
              <BalanceLine data={series} height={190} className="dash-balance-chart" />

              <div className="dash-account-detail__subhead">
                <h3 className="dash-account-detail__subtitle">Recent activity</h3>
                <Link
                  href="/dashboard/transactions"
                  className="dash-account-detail__all"
                >
                  All transactions
                  <ArrowRight className="dash-account-detail__all-icon" aria-hidden />
                </Link>
              </div>
              {accountTransactions.length === 0 ? (
                <p className="dash-account-empty">No activity on this account yet.</p>
              ) : (
                <ul className="dash-tx-list">
                  {accountTransactions.map((tx) => (
                    <li key={tx.id} className="dash-tx">
                      <CategoryIcon category={tx.category} size="sm" />
                      <div className="dash-tx__body">
                        <p className="dash-tx__merchant">{tx.merchant}</p>
                        <p className="dash-tx__meta">
                          {tx.category} · {formatDate(tx.date)}
                        </p>
                      </div>
                      <span
                        className={`dash-tx__amount tabular ${
                          tx.amount > 0 ? "dash-tone--positive" : ""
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
            <div className="dash-account-detail__body">
              <dl className="dash-detail-list">
                {[
                  ["Account holder", "Jordan Ellis"],
                  ["Account type", accountTypeLabels[selected.type]],
                  ["Account number", `•••• •••• ${selected.last4}`],
                  ["Routing number", "•••• 0221"],
                  ["Currency", "PKR"],
                  ["Status", "Active"],
                  ["Opened", "March 2021"],
                  ["Monthly limit", formatCurrency(selected.type === "business" ? 12000 : 5000, true)],
                ].map(([label, value]) => (
                  <div key={label} className="dash-detail-list__row">
                    <dt className="dash-detail-list__label">{label}</dt>
                    <dd className="dash-detail-list__value tabular">{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="dash-protect-grid">
                <div className="dash-protect">
                  <Lock className="dash-protect__icon" aria-hidden />
                  <div>
                    <p className="dash-protect__title">Details are protected</p>
                    <p className="dash-protect__text">
                      Full numbers require re-authentication in the product.
                    </p>
                  </div>
                </div>
                <div className="dash-protect">
                  <Landmark className="dash-protect__icon" aria-hidden />
                  <div>
                    <p className="dash-protect__title">No external link</p>
                    <p className="dash-protect__text">
                      This demo account does not connect to a real bank.
                    </p>
                  </div>
                </div>
              </div>

              <div className="dash-account-detail__actions">
                <Button variant="outline" size="sm" onClick={exportAccount}>
                  <Download className="dash-btn-icon" aria-hidden />
                  Download statement
                </Button>
                <Link href="/dashboard/payments" className="dash-outline-link">
                  <Send className="dash-btn-icon" aria-hidden />
                  Move money
                </Link>
              </div>
              <p className="dash-account-detail__stamp">
                <ArrowDownLeft className="dash-account-detail__stamp-icon" aria-hidden />
                Last reconciled today at 09:42 PKT
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
