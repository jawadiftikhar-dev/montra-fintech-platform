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
    <div className={`feat-demo ${className ?? ""}`}>
      <div className="feat-demo__head">
        <span className="feat-demo__label">
          <span className="feat-demo__label-dot" aria-hidden />
          {label}
        </span>
        {meta && <span className="feat-demo__meta">{meta}</span>}
      </div>
      <div className="feat-demo__body">{children}</div>
    </div>
  );
}

const toneDot = {
  lime: "feat-demo__tone--chart1",
  sky: "feat-demo__tone--chart3",
  violet: "feat-demo__tone--chart5",
  sand: "feat-demo__tone--chart4",
} as const;

export function FeatureDemo({ variant }: { variant: Feature["demo"] }) {
  if (variant === "overview") {
    return (
      <Frame label="All accounts" meta="4 connected">
        <div className="feat-demo__balance-row">
          <div>
            <p className="feat-demo__eyebrow">Available</p>
            <p className="feat-demo__balance">
              Rs 36,069,927.60
            </p>
          </div>
          <span className="feat-demo__delta">
            +2.4%
          </span>
        </div>
        <div className="feat-demo__sparkline">
          <Sparkline
            values={[58, 62, 60, 68, 64, 72, 69, 78, 74, 84, 80, 92]}
            height={48}
            className="feat-demo__sparkline-svg"
            animate={false}
          />
        </div>
        <ul className="feat-demo__accounts">
          {accounts.slice(0, 3).map((account) => (
            <li key={account.id} className="feat-demo__account">
              <span className={`feat-demo__tone ${toneDot[account.tone]}`} aria-hidden />
              <span className="feat-demo__account-name">{account.name}</span>
              <span className="feat-demo__account-amount">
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
        <div className="feat-demo__chips">
          {["All", "Dining", "Shopping"].map((chip, index) => (
            <span
              key={chip}
              className={`feat-demo__chip ${index === 0 ? "is-active" : ""}`}
            >
              {chip}
            </span>
          ))}
        </div>
        <ul className="feat-demo__tx-list">
          {transactions.slice(24, 29).map((tx) => (
            <li key={tx.id} className="feat-demo__tx">
              <span className="feat-demo__tx-icon">
                {tx.amount > 0 ? (
                  <ArrowDownLeft className="feat-demo__icon" aria-hidden />
                ) : (
                  <ArrowUpRight className="feat-demo__icon" aria-hidden />
                )}
              </span>
              <span className="feat-demo__tx-main">
                <span className="feat-demo__tx-merchant">{tx.merchant}</span>
                <span className="feat-demo__tx-category">{tx.category}</span>
              </span>
              <span className={`feat-demo__tx-amount ${tx.amount > 0 ? "feat-demo__tx-amount--positive" : ""}`}>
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
        <div className="feat-demo__people">
          {["MC", "HS", "NW"].map((initials, index) => (
            <span
              key={initials}
              className={`feat-demo__person ${index === 0 ? "is-active" : ""}`}
            >
              {initials}
            </span>
          ))}
          <span className="feat-demo__person feat-demo__person--add">
            +
          </span>
        </div>
        <p className="feat-demo__eyebrow feat-demo__eyebrow--spaced">You send</p>
        <p className="feat-demo__amount">Rs 117,600.00</p>
        <dl className="feat-demo__details">
          {[
            ["Fee", "Rs 0.00"],
            ["Arrives", "Instantly"],
            ["To", "Maya Chen · MONTRA"],
          ].map(([label, value]) => (
            <div key={label} className="feat-demo__detail-row">
              <dt className="feat-demo__detail-label">{label}</dt>
              <dd className="feat-demo__detail-value">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="feat-demo__action">
          Review transfer
          <ArrowUpRight className="feat-demo__icon" aria-hidden />
        </div>
      </Frame>
    );
  }

  if (variant === "card") {
    return (
      <Frame label="Card controls" meta="Virtual · 8871">
        <div className="feat-demo__card">
          <div className="feat-demo__card-top">
            <span className="feat-demo__card-brand">MONTRA</span>
            <span className="feat-demo__card-network">Visa</span>
          </div>
          <p className="feat-demo__card-number">
            •••• •••• •••• 8871
          </p>
          <div className="feat-demo__card-meta">
            <span>Jordan Ellis</span>
            <span className="feat-demo__tabular">03/28</span>
          </div>
        </div>
        <div className="feat-demo__control">
          <span className="feat-demo__control-label">
            <Snowflake className="feat-demo__icon" aria-hidden />
            Freeze card
          </span>
          <span className="feat-demo__toggle" aria-hidden>
            <span className="feat-demo__toggle-thumb" />
          </span>
        </div>
        <div className="feat-demo__limit">
          <div className="feat-demo__limit-row">
            <span className="feat-demo__limit-label">Monthly limit</span>
            <span className="feat-demo__limit-value">Rs 87,360 / Rs 420,000</span>
          </div>
          <div className="feat-demo__meter">
            <div className="feat-demo__meter-fill feat-demo__meter-fill--21" />
          </div>
        </div>
      </Frame>
    );
  }

  if (variant === "chart") {
    const max = Math.max(...monthlyCashflow.slice(-6).map((m) => m.income));
    return (
      <Frame label="Cashflow" meta="6 months">
        <div className="feat-demo__chart-head">
          <div>
            <p className="feat-demo__eyebrow">Net flow</p>
            <p className="feat-demo__balance">
              +Rs 946,680
            </p>
          </div>
          <span className="feat-demo__saved">41% saved</span>
        </div>
        <div className="feat-demo__bars">
          {monthlyCashflow.slice(-6).map((month) => (
            <div key={month.month} className="feat-demo__bar-col">
              <div className="feat-demo__bar-pair">
                <span
                  className="feat-demo__bar feat-demo__bar--income"
                  style={{ height: `${(month.income / max) * 100}%` }}
                />
                <span
                  className="feat-demo__bar feat-demo__bar--expense"
                  style={{ height: `${(month.expenses / max) * 100}%` }}
                />
              </div>
              <span className="feat-demo__bar-label">{formatMonth(month.month)}</span>
            </div>
          ))}
        </div>
      </Frame>
    );
  }

  if (variant === "budget") {
    return (
      <Frame label="Budgets" meta="December">
        <div className="feat-demo__budgets">
          {budgets.slice(0, 4).map((budget) => {
            const pct = Math.round((budget.spent / budget.limit) * 100);
            return (
              <div key={budget.id} className="feat-demo__budget">
                <div className="feat-demo__budget-row">
                  <span className="feat-demo__budget-name">{budget.name}</span>
                  <span className={`feat-demo__budget-amount ${pct > 85 ? "feat-demo__budget-amount--over" : ""}`}>
                    {formatCurrency(budget.spent, true)} / {formatCurrency(budget.limit, true)}
                  </span>
                </div>
                <div className="feat-demo__meter feat-demo__meter--budget">
                  <div
                    className={`feat-demo__meter-fill ${pct > 85 ? "feat-demo__meter-fill--negative" : ""}`}
                    style={{ width: `${Math.min(pct, 100)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
        <div className="feat-demo__total">
          <span className="feat-demo__total-label">Total remaining</span>
          <span className="feat-demo__total-value">Rs 112,638.40</span>
        </div>
      </Frame>
    );
  }

  if (variant === "insight") {
    return (
      <Frame label="Weekly insight" meta="3 observations">
        <div className="feat-demo__insights">
          {[
            {
              title: "Figma renewed at Rs 4,480/month",
              body: "Up from Rs 3,360. Two other subscriptions renew this week.",
            },
            {
              title: "Dining is 84% of budget",
              body: "At this pace you'll pass Rs 89,600 by Dec 19.",
            },
            {
              title: "Savings rate improved",
              body: "41% this month, up from 34% in November.",
            },
          ].map((item, index) => (
            <div
              key={item.title}
              className={`feat-demo__insight ${index === 0 ? "feat-demo__insight--flagged" : ""}`}
            >
              <div className="feat-demo__insight-row">
                <Sparkles className="feat-demo__insight-icon" aria-hidden />
                <div>
                  <p className="feat-demo__insight-title">{item.title}</p>
                  <p className="feat-demo__insight-body">{item.body}</p>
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
      <div className="feat-demo__workspaces">
        {[
          { name: "Personal", balance: "Rs 17,004,400", tone: "feat-demo__tone--chart3" },
          { name: "Business", balance: "Rs 19,065,200", tone: "feat-demo__tone--chart5" },
        ].map((context) => (
          <div key={context.name} className="feat-demo__workspace">
            <div className="feat-demo__workspace-head">
              <span className={`feat-demo__tone ${context.tone}`} aria-hidden />
              <span className="feat-demo__workspace-name">
                {context.name}
              </span>
            </div>
            <p className="feat-demo__workspace-balance">
              {context.balance}
            </p>
            <div className="feat-demo__workspace-bars">
              <div className="feat-demo__workspace-bar">
                <div className={`feat-demo__workspace-fill ${context.tone}`} />
              </div>
              <div className="feat-demo__workspace-bar">
                <div className="feat-demo__workspace-fill feat-demo__workspace-fill--accent" />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="feat-demo__share">
        <span className="feat-demo__share-label">
          <Lock className="feat-demo__icon" aria-hidden />
          Shared with 2 people
        </span>
        <span className="feat-demo__share-view">
          <Check className="feat-demo__icon" aria-hidden />
          View only
        </span>
      </div>
    </Frame>
  );
}
