"use client";

import { motion } from "framer-motion";
import {
  ArrowDownLeft,
  ArrowUpRight,
  CreditCard,
  Eye,
  MoreHorizontal,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";
import { Counter } from "@/components/motion/counter";
import { Sparkline } from "@/components/charts/sparkline";
import { accounts } from "@/data/accounts";
import { cn } from "@/lib/utils";

const recent = [
  {
    merchant: "Halcyon Studio",
    detail: "Transfer received",
    amount: "+$1,850.00",
    positive: true,
    icon: ArrowDownLeft,
  },
  {
    merchant: "Northwind Market",
    detail: "Groceries · today",
    amount: "−$84.32",
    positive: false,
    icon: ShoppingBag,
  },
  {
    merchant: "Figma",
    detail: "Subscription · Dec 8",
    amount: "−$16.00",
    positive: false,
    icon: CreditCard,
  },
];

const balanceSeries = [58, 62, 60, 68, 64, 72, 69, 78, 74, 84, 80, 92, 88, 96];

export function HeroDashboard() {
  return (
    <div className="relative mx-auto w-full max-w-[33rem]">
      {/* main app surface */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-xl border border-line bg-surface p-2.5 shadow-lift sm:p-3"
      >
        <div className="rounded-lg border border-line/80 bg-bg/70 p-4 sm:p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="flex items-center gap-1.5 text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-muted">
                Total balance
                <Eye className="h-3 w-3" aria-hidden />
              </p>
              <p className="mt-2 font-display text-[1.9rem] font-semibold leading-none tracking-[-0.04em] tabular sm:text-[2.2rem]">
                <Counter to={128821.17} prefix="$" decimals={2} duration={1.8} />
              </p>
              <div className="mt-2.5 flex items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-pill bg-accent/15 px-1.5 py-0.5 text-[0.625rem] font-semibold text-accent-text">
                  <TrendingUp className="h-2.5 w-2.5" aria-hidden />
                  +2.4%
                </span>
                <span className="text-[0.625rem] text-muted">vs last month</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="rounded-pill border border-line bg-surface px-2 py-1 text-[0.5625rem] font-medium text-muted">
                Dec 2026
              </span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-line text-muted">
                <MoreHorizontal className="h-3 w-3" aria-hidden />
              </span>
            </div>
          </div>

          <div className="mt-5 h-[74px] sm:h-[86px]">
            <Sparkline values={balanceSeries} className="h-full w-full" height={86} />
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-line/70 pt-3">
            <div className="flex gap-1">
              {["1W", "1M", "3M", "1Y"].map((range) => (
                <span
                  key={range}
                  className={cn(
                    "rounded-pill px-2 py-1 text-[0.5625rem] font-semibold",
                    range === "1M"
                      ? "bg-ink text-bg"
                      : "text-muted",
                  )}
                >
                  {range}
                </span>
              ))}
            </div>
            <span className="text-[0.5625rem] text-muted">Live · illustrative data</span>
          </div>
        </div>

        <div className="mt-2.5 grid grid-cols-2 gap-2.5">
          <div className="rounded-lg border border-line/80 bg-bg/70 p-3.5">
            <div className="flex items-center justify-between">
              <p className="text-[0.625rem] font-medium text-muted">Spend this month</p>
              <ArrowUpRight className="h-3 w-3 text-muted" aria-hidden />
            </div>
            <p className="mt-1.5 font-display text-lg font-semibold tracking-tight tabular">
              $4,869.00
            </p>
            <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-raised">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "68%" }}
                transition={{ duration: 1.1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-accent"
              />
            </div>
            <p className="mt-2 text-[0.5625rem] text-muted">68% of $7,150 planned</p>
          </div>

          <div className="rounded-lg border border-line/80 bg-bg/70 p-3.5">
            <div className="flex items-center justify-between">
              <p className="text-[0.625rem] font-medium text-muted">Savings rate</p>
              <span className="text-[0.5625rem] font-semibold text-accent-text">
                +7%
              </span>
            </div>
            <div className="mt-1.5 flex items-center gap-2.5">
              <div className="relative h-10 w-10 shrink-0">
                <svg viewBox="0 0 36 36" className="h-10 w-10 -rotate-90" aria-hidden>
                  <circle cx="18" cy="18" r="15" fill="none" strokeWidth="3.5" className="stroke-raised" />
                  <motion.circle
                    cx="18"
                    cy="18"
                    r="15"
                    fill="none"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    className="stroke-accent"
                    strokeDasharray="94.2"
                    initial={{ strokeDashoffset: 94.2 }}
                    animate={{ strokeDashoffset: 94.2 * (1 - 0.41) }}
                    transition={{ duration: 1.2, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  />
                </svg>
              </div>
              <div>
                <p className="font-display text-lg font-semibold leading-none tracking-tight tabular">
                  41%
                </p>
                <p className="mt-1 text-[0.5625rem] leading-tight text-muted">
                  of income kept
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-2.5 rounded-lg border border-line/80 bg-bg/70 p-3.5">
          <div className="flex items-center justify-between">
            <p className="text-[0.625rem] font-medium text-muted">Recent activity</p>
            <span className="text-[0.5625rem] font-medium text-ink">View all</span>
          </div>
          <ul className="mt-2 divide-y divide-line/60">
            {recent.map((item) => (
              <li key={item.merchant} className="flex items-center gap-2.5 py-2 first:pt-1.5 last:pb-0">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-raised text-muted">
                  <item.icon className="h-3 w-3" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[0.625rem] font-medium leading-tight">
                    {item.merchant}
                  </span>
                  <span className="block truncate text-[0.5625rem] text-muted">
                    {item.detail}
                  </span>
                </span>
                <span
                  className={cn(
                    "text-[0.625rem] font-semibold tabular",
                    item.positive ? "text-positive" : "text-ink",
                  )}
                >
                  {item.amount}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      {/* floating transaction slips */}
      <motion.div
        initial={{ opacity: 0, y: 16, x: 8 }}
        animate={{ opacity: 1, y: 0, x: 0 }}
        transition={{ duration: 0.8, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -right-3 top-24 hidden w-[12.5rem] animate-float rounded-md border border-line bg-surface/95 p-3 shadow-lift backdrop-blur sm:block lg:-right-10"
      >
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-accent-ink">
            <ArrowDownLeft className="h-4 w-4" aria-hidden />
          </span>
          <div className="min-w-0">
            <p className="text-[0.5625rem] font-medium uppercase tracking-wider text-muted">
              Payment received
            </p>
            <p className="font-display text-sm font-semibold tabular">+$1,850.00</p>
          </div>
        </div>
        <p className="mt-2 truncate text-[0.5625rem] text-muted">Halcyon Studio · INV-0231</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16, x: -8 }}
        animate={{ opacity: 1, y: 0, x: 0 }}
        transition={{ duration: 0.8, delay: 1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -bottom-5 -left-3 hidden w-[11.5rem] animate-float rounded-md border border-line bg-surface/95 p-3 shadow-lift backdrop-blur [animation-delay:-2.5s] sm:block lg:-left-8"
      >
        <div className="flex items-center justify-between">
          <p className="text-[0.5625rem] font-medium uppercase tracking-wider text-muted">
            Savings
          </p>
          <span className="text-[0.5625rem] font-semibold text-positive">+4.1%</span>
        </div>
        <p className="mt-1 font-display text-sm font-semibold tabular">$48,250.00</p>
        <div className="mt-2 flex h-5 items-end gap-0.5" aria-hidden>
          {accounts[1].trend.map((value, index) => (
            <span
              key={index}
              style={{ height: `${Math.max(18, value)}%` }}
              className="flex-1 rounded-[1px] bg-accent/35 last:bg-accent"
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
