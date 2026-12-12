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

const recent = [
  {
    merchant: "Halcyon Studio",
    detail: "Transfer received",
    amount: "+Rs 518,000.00",
    positive: true,
    icon: ArrowDownLeft,
  },
  {
    merchant: "Northwind Market",
    detail: "Groceries · today",
    amount: "−Rs 23,609.60",
    positive: false,
    icon: ShoppingBag,
  },
  {
    merchant: "Figma",
    detail: "Subscription · Dec 8",
    amount: "−Rs 4,480.00",
    positive: false,
    icon: CreditCard,
  },
];

const balanceSeries = [58, 62, 60, 68, 64, 72, 69, 78, 74, 84, 80, 92, 88, 96];

export function HeroDashboard() {
  return (
    <div className="home-dash">
      {/* main app surface */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="home-dash__surface"
      >
        <div className="home-dash__inner">
          <div className="home-dash__top">
            <div className="home-dash__balance">
              <p className="home-dash__balance-label">
                Total balance
                <Eye className="home-icon home-icon--xs" aria-hidden />
              </p>
              <p className="home-dash__balance-value tabular">
                <Counter to={36069927.6} prefix="Rs " decimals={2} duration={1.8} />
              </p>
              <div className="home-dash__delta">
                <span className="home-dash__delta-badge">
                  <TrendingUp className="home-icon home-icon--2xs" aria-hidden />
                  +2.4%
                </span>
                <span className="home-dash__delta-note">vs last month</span>
              </div>
            </div>
            <div className="home-dash__meta">
              <span className="home-dash__date">Dec 2026</span>
              <span className="home-dash__more">
                <MoreHorizontal className="home-icon home-icon--xs" aria-hidden />
              </span>
            </div>
          </div>

          <div className="home-dash__sparkline">
            <Sparkline values={balanceSeries} className="home-dash__spark" height={86} />
          </div>

          <div className="home-dash__ranges">
            <div className="home-dash__range-group">
              {["1W", "1M", "3M", "1Y"].map((range) => (
                <span
                  key={range}
                  className={
                    range === "1M"
                      ? "home-dash__range is-active"
                      : "home-dash__range"
                  }
                >
                  {range}
                </span>
              ))}
            </div>
            <span className="home-dash__live">Live · illustrative data</span>
          </div>
        </div>

        <div className="home-dash__stats">
          <div className="home-dash__stat">
            <div className="home-dash__stat-head">
              <p className="home-dash__stat-label">Spend this month</p>
              <ArrowUpRight className="home-icon home-icon--xs home-icon--muted" aria-hidden />
            </div>
            <p className="home-dash__stat-value tabular">Rs 1,363,320.00</p>
            <div className="home-dash__meter">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "68%" }}
                transition={{ duration: 1.1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="home-dash__meter-fill"
              />
            </div>
            <p className="home-dash__stat-note">68% of Rs 2,002,000 planned</p>
          </div>

          <div className="home-dash__stat">
            <div className="home-dash__stat-head">
              <p className="home-dash__stat-label">Savings rate</p>
              <span className="home-dash__savings-delta">+7%</span>
            </div>
            <div className="home-dash__savings-row">
              <div className="home-dash__ring">
                <svg viewBox="0 0 36 36" className="home-dash__ring-svg" aria-hidden>
                  <circle cx="18" cy="18" r="15" fill="none" strokeWidth="3.5" className="home-dash__ring-track" />
                  <motion.circle
                    cx="18"
                    cy="18"
                    r="15"
                    fill="none"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    className="home-dash__ring-progress"
                    strokeDasharray="94.2"
                    initial={{ strokeDashoffset: 94.2 }}
                    animate={{ strokeDashoffset: 94.2 * (1 - 0.41) }}
                    transition={{ duration: 1.2, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  />
                </svg>
              </div>
              <div className="home-dash__savings">
                <p className="home-dash__savings-value tabular">41%</p>
                <p className="home-dash__savings-note">of income kept</p>
              </div>
            </div>
          </div>
        </div>

        <div className="home-dash__activity">
          <div className="home-dash__activity-head">
            <p className="home-dash__activity-label">Recent activity</p>
            <span className="home-dash__activity-link">View all</span>
          </div>
          <ul className="home-dash__activity-list">
            {recent.map((item) => (
              <li key={item.merchant} className="home-dash__activity-item">
                <span className="home-dash__activity-icon">
                  <item.icon className="home-icon home-icon--xs" aria-hidden />
                </span>
                <span className="home-dash__activity-main">
                  <span className="home-dash__activity-merchant">
                    {item.merchant}
                  </span>
                  <span className="home-dash__activity-detail">
                    {item.detail}
                  </span>
                </span>
                <span
                  className={
                    item.positive
                      ? "home-dash__activity-amount home-dash__activity-amount--positive tabular"
                      : "home-dash__activity-amount tabular"
                  }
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
        className="home-dash__slip home-dash__slip--received"
      >
        <div className="home-dash__slip-row">
          <span className="home-dash__slip-icon">
            <ArrowDownLeft className="home-icon home-icon--md" aria-hidden />
          </span>
          <div className="home-dash__slip-body">
            <p className="home-dash__slip-label">Payment received</p>
            <p className="home-dash__slip-amount tabular">+Rs 518,000.00</p>
          </div>
        </div>
        <p className="home-dash__slip-detail">Halcyon Studio · INV-0231</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16, x: -8 }}
        animate={{ opacity: 1, y: 0, x: 0 }}
        transition={{ duration: 0.8, delay: 1, ease: [0.22, 1, 0.36, 1] }}
        className="home-dash__slip home-dash__slip--savings"
      >
        <div className="home-dash__slip-head">
          <p className="home-dash__slip-label">Savings</p>
          <span className="home-dash__slip-delta">+4.1%</span>
        </div>
        <p className="home-dash__slip-amount tabular">Rs 13,510,000.00</p>
        <div className="home-dash__bars" aria-hidden>
          {accounts[1].trend.map((value, index) => (
            <span
              key={index}
              style={{ height: `${Math.max(18, value)}%` }}
              className="home-dash__bar"
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
