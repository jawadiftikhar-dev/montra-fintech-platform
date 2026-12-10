export type CashflowPoint = {
  month: string;
  income: number;
  expenses: number;
};

export const monthlyCashflow: CashflowPoint[] = [
  { month: "2026-01", income: 9120, expenses: 6480 },
  { month: "2026-02", income: 9450, expenses: 5820 },
  { month: "2026-03", income: 8980, expenses: 7010 },
  { month: "2026-04", income: 10240, expenses: 6240 },
  { month: "2026-05", income: 9760, expenses: 6890 },
  { month: "2026-06", income: 11820, expenses: 7420 },
  { month: "2026-07", income: 9340, expenses: 5980 },
  { month: "2026-08", income: 10060, expenses: 6630 },
  { month: "2026-09", income: 10880, expenses: 7120 },
  { month: "2026-10", income: 9920, expenses: 6410 },
  { month: "2026-11", income: 12550, expenses: 7280 },
  { month: "2026-12", income: 8250, expenses: 4869 },
];

export type BalancePoint = { date: string; label: string; value: number };

export const balanceTrend: BalancePoint[] = [
  { date: "2026-11-11", label: "Nov 11", value: 118420 },
  { date: "2026-11-13", label: "Nov 13", value: 119260 },
  { date: "2026-11-15", label: "Nov 15", value: 124980 },
  { date: "2026-11-17", label: "Nov 17", value: 123640 },
  { date: "2026-11-19", label: "Nov 19", value: 122180 },
  { date: "2026-11-21", label: "Nov 21", value: 124410 },
  { date: "2026-11-23", label: "Nov 23", value: 125860 },
  { date: "2026-11-25", label: "Nov 25", value: 126240 },
  { date: "2026-11-27", label: "Nov 27", value: 124720 },
  { date: "2026-11-29", label: "Nov 29", value: 125380 },
  { date: "2026-12-01", label: "Dec 1", value: 119206 },
  { date: "2026-12-03", label: "Dec 3", value: 120440 },
  { date: "2026-12-05", label: "Dec 5", value: 121180 },
  { date: "2026-12-07", label: "Dec 7", value: 122640 },
  { date: "2026-12-09", label: "Dec 9", value: 127590 },
  { date: "2026-12-10", label: "Dec 10", value: 128821 },
];

export type CategorySpend = {
  category: string;
  value: number;
  tone: "chart1" | "chart2" | "chart3" | "chart4" | "chart5" | "chart6";
};

export const spendingByCategory: CategorySpend[] = [
  { category: "Housing", value: 2100, tone: "chart3" },
  { category: "Shopping", value: 1154, tone: "chart5" },
  { category: "Groceries", value: 438, tone: "chart1" },
  { category: "Travel", value: 340, tone: "chart4" },
  { category: "Dining", value: 268, tone: "chart6" },
  { category: "Everything else", value: 569, tone: "chart2" },
];

export const topMerchants = [
  { name: "Aurelle Home", amount: 842, count: 1 },
  { name: "Northwind Market", amount: 168.64, count: 2 },
  { name: "Delta Air Lines", amount: 340, count: 1 },
  { name: "Osteria Sable", amount: 74.5, count: 1 },
  { name: "Whole Foods Market", amount: 62.18, count: 1 },
];

export const weeklySpend = [
  { week: "Nov 11", amount: 486 },
  { week: "Nov 18", amount: 712 },
  { week: "Nov 25", amount: 529 },
  { week: "Dec 2", amount: 684 },
  { week: "Dec 9", amount: 358 },
];

export const analyticsSummary = {
  netFlow: 3381,
  savingsRate: 41,
  avgDailySpend: 162,
  recurringSpend: 402,
};
