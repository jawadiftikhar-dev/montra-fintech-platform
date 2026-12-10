export type Budget = {
  id: string;
  name: string;
  category: string;
  limit: number;
  spent: number;
  period: "Monthly";
  tone: "lime" | "sky" | "violet" | "sand" | "clay" | "mint";
};

export const budgets: Budget[] = [
  { id: "bud-1", name: "Groceries", category: "Groceries", limit: 620, spent: 438.2, period: "Monthly", tone: "lime" },
  { id: "bud-2", name: "Dining out", category: "Dining", limit: 320, spent: 268.45, period: "Monthly", tone: "clay" },
  { id: "bud-3", name: "Transport", category: "Transport", limit: 180, spent: 196.2, period: "Monthly", tone: "sky" },
  { id: "bud-4", name: "Subscriptions", category: "Subscriptions", limit: 120, spent: 84.97, period: "Monthly", tone: "violet" },
  { id: "bud-5", name: "Shopping", category: "Shopping", limit: 400, spent: 312.8, period: "Monthly", tone: "sand" },
  { id: "bud-6", name: "Health", category: "Health", limit: 150, spent: 48, period: "Monthly", tone: "mint" },
];

export const budgetTones: Record<Budget["tone"], string> = {
  lime: "bg-chart1",
  sky: "bg-chart3",
  violet: "bg-chart5",
  sand: "bg-chart4",
  clay: "bg-chart6",
  mint: "bg-chart2",
};
