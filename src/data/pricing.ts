export type PlanId = "free" | "pro" | "business";

export type Plan = {
  id: PlanId;
  name: string;
  tagline: string;
  monthly: number;
  yearlyMonthly: number;
  cta: string;
  href: string;
  featured?: boolean;
  features: string[];
};

export const plans: Plan[] = [
  {
    id: "free",
    name: "Free",
    tagline: "For getting a clear first view.",
    monthly: 0,
    yearlyMonthly: 0,
    cta: "Start free",
    href: "/signup",
    features: [
      "1 personal account",
      "Up to 3 budgets",
      "Basic expense tracking",
      "1 virtual card",
      "60-day transaction history",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "For people who run their money.",
    monthly: 3360,
    yearlyMonthly: 2520,
    cta: "Start 30 days free",
    href: "/signup",
    featured: true,
    features: [
      "Unlimited accounts",
      "Unlimited budgets and goals",
      "Unlimited virtual cards",
      "Full analytics and insights",
      "Instant transfers",
      "12-month history and exports",
      "Priority support",
    ],
  },
  {
    id: "business",
    name: "Business",
    tagline: "For teams that spend together.",
    monthly: 8120,
    yearlyMonthly: 6720,
    cta: "Talk to us",
    href: "/business",
    features: [
      "Everything in Pro",
      "Team workspaces and roles",
      "Corporate cards with limits",
      "Approval workflows",
      "Accounting exports",
      "Dedicated support",
    ],
  },
];

export type ComparisonValue = string | boolean;

export type ComparisonGroup = {
  group: string;
  rows: { label: string; free: ComparisonValue; pro: ComparisonValue; business: ComparisonValue }[];
};

export const comparison: ComparisonGroup[] = [
  {
    group: "Accounts & cards",
    rows: [
      { label: "Personal accounts", free: "1", pro: "Unlimited", business: "Unlimited" },
      { label: "Virtual cards", free: "1", pro: "Unlimited", business: "Unlimited" },
      { label: "Physical card", free: false, pro: true, business: true },
      { label: "Business accounts", free: false, pro: false, business: true },
      { label: "Shared account access", free: false, pro: "2 people", business: "Unlimited" },
    ],
  },
  {
    group: "Planning",
    rows: [
      { label: "Budgets", free: "Up to 3", pro: "Unlimited", business: "Unlimited" },
      { label: "Savings goals", free: "1", pro: "Unlimited", business: "Unlimited" },
      { label: "Bill radar", free: false, pro: true, business: true },
      { label: "Budget rollover", free: false, pro: true, business: true },
    ],
  },
  {
    group: "Insight",
    rows: [
      { label: "Spending categories", free: "Basic", pro: "Advanced", business: "Advanced" },
      { label: "Cashflow analytics", free: false, pro: true, business: true },
      { label: "Weekly insight digest", free: false, pro: true, business: true },
      { label: "Custom date ranges", free: false, pro: true, business: true },
    ],
  },
  {
    group: "Movement",
    rows: [
      { label: "Internal transfers", free: true, pro: true, business: true },
      { label: "Instant external transfers", free: false, pro: true, business: true },
      { label: "Scheduled payments", free: "2", pro: "Unlimited", business: "Unlimited" },
      { label: "Saved recipients", free: "3", pro: "Unlimited", business: "Unlimited" },
    ],
  },
  {
    group: "Business",
    rows: [
      { label: "Team workspaces", free: false, pro: false, business: true },
      { label: "Approval workflows", free: false, pro: false, business: true },
      { label: "Accounting exports", free: false, pro: "CSV", business: "CSV, OFX, API" },
      { label: "Dedicated support", free: false, pro: false, business: true },
    ],
  },
  {
    group: "Trust & support",
    rows: [
      { label: "Two-factor authentication", free: true, pro: true, business: true },
      { label: "Transaction history", free: "60 days", pro: "12 months", business: "Unlimited" },
      { label: "Support", free: "Help centre", pro: "Priority email", business: "Dedicated contact" },
      { label: "Data export", free: false, pro: true, business: true },
    ],
  },
];
