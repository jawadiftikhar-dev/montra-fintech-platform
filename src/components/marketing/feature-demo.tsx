import {
  ArrowDownLeft,
  ArrowUpRight,
  Check,
  Lock,
  Snowflake,
  Sparkles,
} from "lucide-react";
import { Sparkline } from "@/components/charts/sparkline";
import { accounts } from "@/data/accounts";
import { budgets } from "@/data/budgets";
import { monthlyCashflow } from "@/data/analytics";
import { transactions } from "@/data/transactions";
import type { Feature } from "@/data/features";
import { formatCurrency, formatMonth } from "@/lib/utils";

function Frame({
  label,
  meta,
  children,
  className,
}: {
  label: string;
  meta?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-lg border border-line bg-surface shadow-soft ${className ?? ""}`}>
      <div className="flex items-center justify-between gap-3 border-b border-line/70 px-4 py-2.5">
        <span className="flex items-center gap-1.5 text-[0.5625rem] font-semibold uppercase tracking-[0.14em] text-muted">
          <span className="h-1 w-1 rounded-full bg-accent" aria-hidden />
          {label}
        </span>
        {meta && <span className="text-[0.5625rem] text-muted">{meta}</span>}
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

const toneDot = {
  lime: "bg-chart1",
  sky: "bg-chart3",
  violet: "bg-chart5",
  sand: "bg-chart4",
} as const;

export function FeatureDemo({ variant }: { variant: Feature["demo"] }) {
  if (variant === "overview") {
    return (
      <Frame label="All accounts" meta="4 connected">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[0.5625rem] uppercase tracking-wider text-muted">Available</p>
            <p className="mt-1 font-display text-2xl font-semibold tracking-[-0.04em] tabular">
              $128,821.17
            </p>
          </div>
          <span className="rounded-pill bg-accent/15 px-2 py-0.5 text-[0.5625rem] font-semibold text-accent-text">
            +2.4%
          </span>
        </div>
        <div className="mt-2 h-12">
          <Sparkline
            values={[58, 62, 60, 68, 64, 72, 69, 78, 74, 84, 80, 92]}
            height={48}
            className="h-full w-full"
            animate={false}
          />
        </div>
        <ul className="mt-2 divide-y divide-line/60 border-t border-line/60">
          {accounts.slice(0, 3).map((account) => (
            <li key={account.id} className="flex items-center gap-2.5 py-2">
              <span className={`h-1.5 w-1.5 rounded-full ${toneDot[account.tone]}`} aria-hidden />
              <span className="flex-1 truncate text-[0.6875rem]">{account.name}</span>
              <span className="text-[0.6875rem] font-medium tabular">
                {formatCurrency(account.balance, true)}
              </span>
            </li>
          ))}
        </ul>
      </Frame>
    );
  }

  if (variant === "receipt") {
    return (
      <Frame label="Transactions" meta="December">
        <div className="flex gap-1.5">
          {["All", "Dining", "Shopping"].map((chip, index) => (
            <span
              key={chip}
              className={`rounded-pill px-2 py-1 text-[0.5625rem] font-medium ${
                index === 0 ? "bg-ink text-bg" : "border border-line text-muted"
              }`}
            >
              {chip}
            </span>
          ))}
        </div>
        <ul className="mt-3 divide-y divide-line/60">
          {transactions.slice(24, 29).map((tx) => (
            <li key={tx.id} className="flex items-center gap-2.5 py-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-raised text-muted">
                {tx.amount > 0 ? (
                  <ArrowDownLeft className="h-3 w-3" aria-hidden />
                ) : (
                  <ArrowUpRight className="h-3 w-3" aria-hidden />
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[0.6875rem] font-medium">{tx.merchant}</span>
                <span className="block text-[0.5625rem] text-muted">{tx.category}</span>
              </span>
              <span className={`text-[0.6875rem] font-semibold tabular ${tx.amount > 0 ? "text-positive" : ""}`}>
                {tx.amount > 0 ? "+" : "−"}
                {formatCurrency(Math.abs(tx.amount))}
              </span>
            </li>
          ))}
        </ul>
      </Frame>
    );
  }

  if (variant === "transfer") {
    return (
      <Frame label="New transfer" meta="Secure">
        <div className="flex items-center gap-2">
          {["MC", "HS", "NW"].map((initials, index) => (
            <span
              key={initials}
              className={`flex h-7 w-7 items-center justify-center rounded-full border text-[0.5rem] font-bold ${
                index === 0
                  ? "border-accent bg-accent text-accent-ink"
                  : "border-line text-muted"
              }`}
            >
              {initials}
            </span>
          ))}
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-dashed border-line text-[0.625rem] text-muted">
            +
          </span>
        </div>
        <p className="mt-4 text-[0.5625rem] uppercase tracking-wider text-muted">You send</p>
        <p className="font-display text-3xl font-semibold tracking-[-0.04em] tabular">$420.00</p>
        <dl className="mt-3 space-y-1.5 border-t border-line/60 pt-3 text-[0.625rem]">
          {[
            ["Fee", "$0.00"],
            ["Arrives", "Instantly"],
            ["To", "Maya Chen · MONTRA"],
          ].map(([label, value]) => (
            <div key={label} className="flex items-center justify-between">
              <dt className="text-muted">{label}</dt>
              <dd className="font-medium tabular">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-3 flex h-8 items-center justify-center gap-1.5 rounded-pill bg-accent text-[0.625rem] font-semibold text-accent-ink">
          Review transfer
          <ArrowUpRight className="h-3 w-3" aria-hidden />
        </div>
      </Frame>
    );
  }

  if (variant === "card") {
    return (
      <Frame label="Card controls" meta="Virtual · 8871">
        <div className="relative overflow-hidden rounded-md bg-ink p-4 text-bg">
          <div className="flex items-center justify-between">
            <span className="font-display text-[0.625rem] font-bold tracking-[0.16em]">MONTRA</span>
            <span className="text-[0.5rem] uppercase tracking-wider text-bg/70">Visa</span>
          </div>
          <p className="mt-8 text-[0.6875rem] tracking-[0.2em] text-bg/80 tabular">
            •••• •••• •••• 8871
          </p>
          <div className="mt-3 flex items-center justify-between text-[0.5rem] uppercase tracking-wider text-bg/70">
            <span>Jordan Ellis</span>
            <span className="tabular">03/28</span>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between text-[0.625rem]">
          <span className="flex items-center gap-1.5 text-muted">
            <Snowflake className="h-3 w-3" aria-hidden />
            Freeze card
          </span>
          <span className="relative h-4 w-8 rounded-full bg-accent p-0.5" aria-hidden>
            <span className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full bg-white" />
          </span>
        </div>
        <div className="mt-3 border-t border-line/60 pt-3">
          <div className="flex items-center justify-between text-[0.5625rem]">
            <span className="text-muted">Monthly limit</span>
            <span className="font-medium tabular">$312 / $1,500</span>
          </div>
          <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-raised">
            <div className="h-full w-[21%] rounded-full bg-accent" />
          </div>
        </div>
      </Frame>
    );
  }

  if (variant === "chart") {
    const max = Math.max(...monthlyCashflow.slice(-6).map((m) => m.income));
    return (
      <Frame label="Cashflow" meta="6 months">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[0.5625rem] uppercase tracking-wider text-muted">Net flow</p>
            <p className="mt-1 font-display text-2xl font-semibold tracking-[-0.04em] tabular">
              +$3,381
            </p>
          </div>
          <span className="text-[0.5625rem] font-medium text-positive">41% saved</span>
        </div>
        <div className="mt-5 flex h-28 items-end gap-2">
          {monthlyCashflow.slice(-6).map((month) => (
            <div key={month.month} className="flex flex-1 flex-col items-center gap-1">
              <div className="flex h-24 w-full items-end justify-center gap-[2px]">
                <span
                  className="w-1/2 rounded-t-[2px] bg-accent/75"
                  style={{ height: `${(month.income / max) * 100}%` }}
                />
                <span
                  className="w-1/2 rounded-t-[2px] bg-chart5/55"
                  style={{ height: `${(month.expenses / max) * 100}%` }}
                />
              </div>
              <span className="text-[0.5rem] text-muted">{formatMonth(month.month)}</span>
            </div>
          ))}
        </div>
      </Frame>
    );
  }

  if (variant === "budget") {
    return (
      <Frame label="Budgets" meta="December">
        <div className="space-y-3.5">
          {budgets.slice(0, 4).map((budget) => {
            const pct = Math.round((budget.spent / budget.limit) * 100);
            return (
              <div key={budget.id}>
                <div className="flex items-center justify-between text-[0.625rem]">
                  <span className="font-medium">{budget.name}</span>
                  <span className={`tabular ${pct > 85 ? "text-negative" : "text-muted"}`}>
                    {formatCurrency(budget.spent, true)} / {formatCurrency(budget.limit, true)}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-raised">
                  <div
                    className={`h-full rounded-full ${pct > 85 ? "bg-negative" : "bg-accent"}`}
                    style={{ width: `${Math.min(pct, 100)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-line/60 pt-3 text-[0.625rem]">
          <span className="text-muted">Total remaining</span>
          <span className="font-semibold tabular">$402.28</span>
        </div>
      </Frame>
    );
  }

  if (variant === "insight") {
    return (
      <Frame label="Weekly insight" meta="3 observations">
        <div className="space-y-2.5">
          {[
            {
              title: "Figma renewed at $16/month",
              body: "Up from $12. Two other subscriptions renew this week.",
            },
            {
              title: "Dining is 84% of budget",
              body: "At this pace you'll pass $320 by Dec 19.",
            },
            {
              title: "Savings rate improved",
              body: "41% this month, up from 34% in November.",
            },
          ].map((item, index) => (
            <div
              key={item.title}
              className={`rounded-md border p-3 ${
                index === 0 ? "border-accent/30 bg-accent/[0.05]" : "border-line bg-bg/50"
              }`}
            >
              <div className="flex items-start gap-2">
                <Sparkles className="mt-0.5 h-3 w-3 shrink-0 text-accent-text" aria-hidden />
                <div>
                  <p className="text-[0.625rem] font-medium leading-snug">{item.title}</p>
                  <p className="mt-0.5 text-[0.5625rem] leading-relaxed text-muted">{item.body}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Frame>
    );
  }

  return (
    <Frame label="Workspaces" meta="2 contexts">
      <div className="grid grid-cols-2 gap-2.5">
        {[
          { name: "Personal", balance: "$60,730", tone: "bg-chart3" },
          { name: "Business", balance: "$68,090", tone: "bg-chart5" },
        ].map((context) => (
          <div key={context.name} className="rounded-md border border-line bg-bg/50 p-3">
            <div className="flex items-center gap-1.5">
              <span className={`h-1.5 w-1.5 rounded-full ${context.tone}`} aria-hidden />
              <span className="text-[0.5625rem] uppercase tracking-wider text-muted">
                {context.name}
              </span>
            </div>
            <p className="mt-1.5 font-display text-base font-semibold tabular">
              {context.balance}
            </p>
            <div className="mt-3 space-y-1">
              <div className="h-1 w-full overflow-hidden rounded-full bg-raised">
                <div className={`h-full w-2/3 rounded-full ${context.tone}`} />
              </div>
              <div className="h-1 w-full overflow-hidden rounded-full bg-raised">
                <div className="h-full w-1/3 rounded-full bg-accent" />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between rounded-md border border-line/70 px-3 py-2 text-[0.625rem]">
        <span className="flex items-center gap-1.5 text-muted">
          <Lock className="h-3 w-3" aria-hidden />
          Shared with 2 people
        </span>
        <span className="flex items-center gap-1 font-medium text-positive">
          <Check className="h-3 w-3" aria-hidden />
          View only
        </span>
      </div>
    </Frame>
  );
}
