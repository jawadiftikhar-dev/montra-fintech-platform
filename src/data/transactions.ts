export type TransactionCategory =
  | "Income"
  | "Groceries"
  | "Dining"
  | "Transport"
  | "Subscriptions"
  | "Shopping"
  | "Housing"
  | "Utilities"
  | "Health"
  | "Travel"
  | "Transfer"
  | "Software"
  | "Interest"
  | "Refund";

export type TransactionMethod =
  | "Card"
  | "Transfer"
  | "Direct deposit"
  | "Apple Pay"
  | "ACH";

export type Transaction = {
  id: string;
  merchant: string;
  category: TransactionCategory;
  accountId: string;
  date: string;
  amount: number;
  status: "completed" | "pending";
  method: TransactionMethod;
  note?: string;
};

export const transactions: Transaction[] = [
  { id: "tx-01", merchant: "Meridian Labs Payroll", category: "Income", accountId: "acc-checking", date: "2026-12-01", amount: 6400, status: "completed", method: "Direct deposit", note: "December salary" },
  { id: "tx-02", merchant: "Fieldstone Residences", category: "Housing", accountId: "acc-checking", date: "2026-12-01", amount: -2100, status: "completed", method: "ACH", note: "Rent · December" },
  { id: "tx-03", merchant: "Aurelle Home", category: "Shopping", accountId: "acc-checking", date: "2026-12-01", amount: -842, status: "completed", method: "Card", note: "Lounge chair" },
  { id: "tx-04", merchant: "Whole Foods Market", category: "Groceries", accountId: "acc-checking", date: "2026-12-02", amount: -62.18, status: "completed", method: "Apple Pay" },
  { id: "tx-05", merchant: "Delta Air Lines", category: "Travel", accountId: "acc-checking", date: "2026-12-02", amount: -340, status: "completed", method: "Card", note: "SFO → JFK" },
  { id: "tx-06", merchant: "Sweetgreen", category: "Dining", accountId: "acc-checking", date: "2026-12-03", amount: -16.45, status: "completed", method: "Apple Pay" },
  { id: "tx-07", merchant: "Noah Williams", category: "Transfer", accountId: "acc-checking", date: "2026-12-03", amount: -120, status: "completed", method: "Transfer", note: "Dinner split" },
  { id: "tx-08", merchant: "Shell", category: "Transport", accountId: "acc-checking", date: "2026-12-03", amount: -48.2, status: "completed", method: "Card" },
  { id: "tx-09", merchant: "Spotify", category: "Subscriptions", accountId: "acc-checking", date: "2026-12-04", amount: -11.99, status: "completed", method: "Card", note: "Premium Duo" },
  { id: "tx-10", merchant: "Lumina Health", category: "Health", accountId: "acc-checking", date: "2026-12-04", amount: -48, status: "completed", method: "Card", note: "Physio session" },
  { id: "tx-11", merchant: "Priya Raman", category: "Transfer", accountId: "acc-checking", date: "2026-12-05", amount: -980, status: "pending", method: "Transfer", note: "December retainer" },
  { id: "tx-12", merchant: "Blue Bottle Coffee", category: "Dining", accountId: "acc-checking", date: "2026-12-05", amount: -6.75, status: "completed", method: "Apple Pay" },
  { id: "tx-13", merchant: "Amazon Web Services", category: "Software", accountId: "acc-business", date: "2026-12-05", amount: -128.44, status: "completed", method: "Card", note: "Cloud infrastructure" },
  { id: "tx-14", merchant: "Maya Chen", category: "Transfer", accountId: "acc-checking", date: "2026-12-06", amount: -420, status: "completed", method: "Transfer", note: "Studio rent share" },
  { id: "tx-15", merchant: "Northwind Market", category: "Groceries", accountId: "acc-checking", date: "2026-12-06", amount: -84.32, status: "completed", method: "Card" },
  { id: "tx-16", merchant: "Uber", category: "Transport", accountId: "acc-checking", date: "2026-12-06", amount: -18.4, status: "completed", method: "Apple Pay" },
  { id: "tx-17", merchant: "Notion Labs", category: "Software", accountId: "acc-business", date: "2026-12-06", amount: -12, status: "completed", method: "Card", note: "Team workspace" },
  { id: "tx-18", merchant: "Halcyon Studio", category: "Income", accountId: "acc-checking", date: "2026-12-08", amount: 1850, status: "completed", method: "Transfer", note: "INV-0231 · Brand system" },
  { id: "tx-19", merchant: "Figma", category: "Subscriptions", accountId: "acc-business", date: "2026-12-08", amount: -16, status: "completed", method: "Card", note: "Pro seat" },
  { id: "tx-20", merchant: "Trader Joe's", category: "Groceries", accountId: "acc-checking", date: "2026-12-08", amount: -47.86, status: "completed", method: "Apple Pay" },
  { id: "tx-21", merchant: "Osteria Sable", category: "Dining", accountId: "acc-checking", date: "2026-12-08", amount: -74.5, status: "completed", method: "Card" },
  { id: "tx-22", merchant: "Lyft", category: "Transport", accountId: "acc-checking", date: "2026-12-09", amount: -14.25, status: "completed", method: "Apple Pay" },
  { id: "tx-23", merchant: "Northwind Supply", category: "Shopping", accountId: "acc-business", date: "2026-12-09", amount: -1240, status: "pending", method: "Card", note: "Declined · card frozen" },
  { id: "tx-24", merchant: "Apple", category: "Subscriptions", accountId: "acc-checking", date: "2026-12-09", amount: -2.99, status: "completed", method: "Card", note: "iCloud 200GB" },
  { id: "tx-25", merchant: "Blue Bottle Coffee", category: "Dining", accountId: "acc-checking", date: "2026-12-10", amount: -6.75, status: "completed", method: "Apple Pay" },
  { id: "tx-26", merchant: "Northwind Market", category: "Groceries", accountId: "acc-checking", date: "2026-12-10", amount: -84.32, status: "completed", method: "Card" },
  { id: "tx-27", merchant: "Uber", category: "Transport", accountId: "acc-checking", date: "2026-12-10", amount: -18.4, status: "completed", method: "Apple Pay" },
  { id: "tx-28", merchant: "Pacific Gas & Electric", category: "Utilities", accountId: "acc-checking", date: "2026-12-07", amount: -96.4, status: "completed", method: "ACH" },
  { id: "tx-29", merchant: "Comcast", category: "Utilities", accountId: "acc-checking", date: "2026-12-07", amount: -79.99, status: "completed", method: "ACH" },
  { id: "tx-30", merchant: "Savings Vault Auto-transfer", category: "Transfer", accountId: "acc-checking", date: "2026-12-07", amount: -500, status: "completed", method: "Transfer", note: "Monthly savings" },
  { id: "tx-31", merchant: "Interest earned", category: "Interest", accountId: "acc-savings", date: "2026-11-30", amount: 42.18, status: "completed", method: "ACH" },
  { id: "tx-32", merchant: "Meridian Labs Payroll", category: "Income", accountId: "acc-checking", date: "2026-11-15", amount: 6400, status: "completed", method: "Direct deposit" },
  { id: "tx-33", merchant: "Fieldstone Residences", category: "Housing", accountId: "acc-checking", date: "2026-11-01", amount: -2100, status: "completed", method: "ACH" },
  { id: "tx-34", merchant: "Aesop", category: "Shopping", accountId: "acc-checking", date: "2026-11-22", amount: -96, status: "completed", method: "Card" },
  { id: "tx-35", merchant: "Hotel Sable", category: "Travel", accountId: "acc-checking", date: "2026-11-18", amount: -212, status: "completed", method: "Card", note: "2 nights · Portland" },
  { id: "tx-36", merchant: "Sable Coffee Roasters", category: "Dining", accountId: "acc-checking", date: "2026-11-17", amount: -9.5, status: "completed", method: "Apple Pay" },
  { id: "tx-37", merchant: "Gamma Software", category: "Income", accountId: "acc-business", date: "2026-11-20", amount: 3200, status: "completed", method: "ACH", note: "Q4 milestone" },
  { id: "tx-38", merchant: "WeWork", category: "Housing", accountId: "acc-business", date: "2026-11-01", amount: -390, status: "completed", method: "ACH", note: "Studio membership" },
  { id: "tx-39", merchant: "Linear", category: "Software", accountId: "acc-business", date: "2026-11-12", amount: -8, status: "completed", method: "Card" },
  { id: "tx-40", merchant: "Vercel", category: "Software", accountId: "acc-business", date: "2026-11-12", amount: -20, status: "completed", method: "Card" },
  { id: "tx-41", merchant: "Refund · Delta Air Lines", category: "Refund", accountId: "acc-checking", date: "2026-11-09", amount: 88.4, status: "completed", method: "Card", note: "Fare difference" },
  { id: "tx-42", merchant: "Equinox", category: "Health", accountId: "acc-checking", date: "2026-11-05", amount: -215, status: "completed", method: "Card" },
  { id: "tx-43", merchant: "Wedding gift · P. Raman", category: "Transfer", accountId: "acc-checking", date: "2026-11-02", amount: -250, status: "completed", method: "Transfer" },
  { id: "tx-44", merchant: "Dividend · VTI", category: "Income", accountId: "acc-investment", date: "2026-11-25", amount: 128.6, status: "completed", method: "ACH" },
];

export const transactionCategories: TransactionCategory[] = [
  "Income",
  "Groceries",
  "Dining",
  "Transport",
  "Subscriptions",
  "Shopping",
  "Housing",
  "Utilities",
  "Health",
  "Travel",
  "Transfer",
  "Software",
  "Interest",
  "Refund",
];
