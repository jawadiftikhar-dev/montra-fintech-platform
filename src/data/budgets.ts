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
  { id: "bud-1", name: "Groceries", category: "Groceries", limit: 173600, spent: 122696, period: "Monthly", tone: "lime" },
  { id: "bud-2", name: "Dining out", category: "Dining", limit: 89600, spent: 75166, period: "Monthly", tone: "clay" },
  { id: "bud-3", name: "Transport", category: "Transport", limit: 50400, spent: 54936, period: "Monthly", tone: "sky" },
  { id: "bud-4", name: "Subscriptions", category: "Subscriptions", limit: 33600, spent: 23792, period: "Monthly", tone: "violet" },
  { id: "bud-5", name: "Shopping", category: "Shopping", limit: 112000, spent: 87584, period: "Monthly", tone: "sand" },
  { id: "bud-6", name: "Health", category: "Health", limit: 42000, spent: 13440, period: "Monthly", tone: "mint" },
];

export const budgetTones: Record<Budget["tone"], string> = {
  lime: "bg-chart1",
  sky: "bg-chart3",
  violet: "bg-chart5",
  sand: "bg-chart4",
  clay: "bg-chart6",
  mint: "bg-chart2",
};
