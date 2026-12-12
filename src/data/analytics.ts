export type CashflowPoint = {
  month: string;
  income: number;
  expenses: number;
};

export const monthlyCashflow: CashflowPoint[] = [
  { month: "2026-01", income: 2553600, expenses: 1814400 },
  { month: "2026-02", income: 2646000, expenses: 1629600 },
  { month: "2026-03", income: 2514400, expenses: 1962800 },
  { month: "2026-04", income: 2867200, expenses: 1747200 },
  { month: "2026-05", income: 2732800, expenses: 1929200 },
  { month: "2026-06", income: 3309600, expenses: 2077600 },
  { month: "2026-07", income: 2615200, expenses: 1674400 },
  { month: "2026-08", income: 2816800, expenses: 1856400 },
  { month: "2026-09", income: 3046400, expenses: 1993600 },
  { month: "2026-10", income: 2777600, expenses: 1794800 },
  { month: "2026-11", income: 3514000, expenses: 2038400 },
  { month: "2026-12", income: 2310000, expenses: 1363320 },
];

export type BalancePoint = { date: string; label: string; value: number };

export const balanceTrend: BalancePoint[] = [
  { date: "2026-11-11", label: "Nov 11", value: 33157600 },
  { date: "2026-11-13", label: "Nov 13", value: 33392800 },
  { date: "2026-11-15", label: "Nov 15", value: 34994400 },
  { date: "2026-11-17", label: "Nov 17", value: 34619200 },
  { date: "2026-11-19", label: "Nov 19", value: 34210400 },
  { date: "2026-11-21", label: "Nov 21", value: 34834800 },
  { date: "2026-11-23", label: "Nov 23", value: 35240800 },
  { date: "2026-11-25", label: "Nov 25", value: 35347200 },
  { date: "2026-11-27", label: "Nov 27", value: 34921600 },
  { date: "2026-11-29", label: "Nov 29", value: 35106400 },
  { date: "2026-12-01", label: "Dec 1", value: 33377680 },
  { date: "2026-12-03", label: "Dec 3", value: 33723200 },
  { date: "2026-12-05", label: "Dec 5", value: 33930400 },
  { date: "2026-12-07", label: "Dec 7", value: 34339200 },
  { date: "2026-12-09", label: "Dec 9", value: 35725200 },
  { date: "2026-12-10", label: "Dec 10", value: 36069880 },
];

export type CategorySpend = {
  category: string;
  value: number;
  tone: "chart1" | "chart2" | "chart3" | "chart4" | "chart5" | "chart6";
};

export const spendingByCategory: CategorySpend[] = [
  { category: "Housing", value: 588000, tone: "chart3" },
  { category: "Shopping", value: 323120, tone: "chart5" },
  { category: "Groceries", value: 122640, tone: "chart1" },
  { category: "Travel", value: 95200, tone: "chart4" },
  { category: "Dining", value: 75040, tone: "chart6" },
  { category: "Everything else", value: 159320, tone: "chart2" },
];

export const topMerchants = [
  { name: "Aurelle Home", amount: 235760, count: 1 },
  { name: "Northwind Market", amount: 47219, count: 2 },
  { name: "PIA", amount: 95200, count: 1 },
  { name: "Cafe Aylanto", amount: 20860, count: 1 },
  { name: "Imtiaz Super Market", amount: 17410, count: 1 },
];

export const weeklySpend = [
  { week: "Nov 11", amount: 136080 },
  { week: "Nov 18", amount: 199360 },
  { week: "Nov 25", amount: 148120 },
  { week: "Dec 2", amount: 191520 },
  { week: "Dec 9", amount: 100240 },
];

export const analyticsSummary = {
  netFlow: 946680,
  savingsRate: 41,
  avgDailySpend: 45360,
  recurringSpend: 112560,
};
