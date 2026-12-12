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
  { id: "tx-01", merchant: "Meridian Labs Payroll", category: "Income", accountId: "acc-checking", date: "2026-12-01", amount: 1792000, status: "completed", method: "Direct deposit", note: "December salary" },
  { id: "tx-02", merchant: "Fieldstone Residences", category: "Housing", accountId: "acc-checking", date: "2026-12-01", amount: -588000, status: "completed", method: "ACH", note: "Rent · December" },
  { id: "tx-03", merchant: "Aurelle Home", category: "Shopping", accountId: "acc-checking", date: "2026-12-01", amount: -235760, status: "completed", method: "Card", note: "Lounge chair" },
  { id: "tx-04", merchant: "Imtiaz Super Market", category: "Groceries", accountId: "acc-checking", date: "2026-12-02", amount: -17410, status: "completed", method: "Apple Pay" },
  { id: "tx-05", merchant: "PIA", category: "Travel", accountId: "acc-checking", date: "2026-12-02", amount: -95200, status: "completed", method: "Card", note: "LHE → KHI" },
  { id: "tx-06", merchant: "Nando's", category: "Dining", accountId: "acc-checking", date: "2026-12-03", amount: -4606, status: "completed", method: "Apple Pay" },
  { id: "tx-07", merchant: "Noah Williams", category: "Transfer", accountId: "acc-checking", date: "2026-12-03", amount: -33600, status: "completed", method: "Transfer", note: "Dinner split" },
  { id: "tx-08", merchant: "Shell", category: "Transport", accountId: "acc-checking", date: "2026-12-03", amount: -13496, status: "completed", method: "Card" },
  { id: "tx-09", merchant: "Spotify", category: "Subscriptions", accountId: "acc-checking", date: "2026-12-04", amount: -3357, status: "completed", method: "Card", note: "Premium Duo" },
  { id: "tx-10", merchant: "Lumina Health", category: "Health", accountId: "acc-checking", date: "2026-12-04", amount: -13440, status: "completed", method: "Card", note: "Physio session" },
  { id: "tx-11", merchant: "Priya Raman", category: "Transfer", accountId: "acc-checking", date: "2026-12-05", amount: -274400, status: "pending", method: "Transfer", note: "December retainer" },
  { id: "tx-12", merchant: "Gloria Jean's", category: "Dining", accountId: "acc-checking", date: "2026-12-05", amount: -1890, status: "completed", method: "Apple Pay" },
  { id: "tx-13", merchant: "Amazon Web Services", category: "Software", accountId: "acc-business", date: "2026-12-05", amount: -35963, status: "completed", method: "Card", note: "Cloud infrastructure" },
  { id: "tx-14", merchant: "Maya Chen", category: "Transfer", accountId: "acc-checking", date: "2026-12-06", amount: -117600, status: "completed", method: "Transfer", note: "Studio rent share" },
  { id: "tx-15", merchant: "Northwind Market", category: "Groceries", accountId: "acc-checking", date: "2026-12-06", amount: -23610, status: "completed", method: "Card" },
  { id: "tx-16", merchant: "Careem", category: "Transport", accountId: "acc-checking", date: "2026-12-06", amount: -5152, status: "completed", method: "Apple Pay" },
  { id: "tx-17", merchant: "Notion Labs", category: "Software", accountId: "acc-business", date: "2026-12-06", amount: -3360, status: "completed", method: "Card", note: "Team workspace" },
  { id: "tx-18", merchant: "Halcyon Studio", category: "Income", accountId: "acc-checking", date: "2026-12-08", amount: 518000, status: "completed", method: "Transfer", note: "INV-0231 · Brand system" },
  { id: "tx-19", merchant: "Figma", category: "Subscriptions", accountId: "acc-business", date: "2026-12-08", amount: -4480, status: "completed", method: "Card", note: "Pro seat" },
  { id: "tx-20", merchant: "Al-Fatah", category: "Groceries", accountId: "acc-checking", date: "2026-12-08", amount: -13401, status: "completed", method: "Apple Pay" },
  { id: "tx-21", merchant: "Cafe Aylanto", category: "Dining", accountId: "acc-checking", date: "2026-12-08", amount: -20860, status: "completed", method: "Card" },
  { id: "tx-22", merchant: "inDrive", category: "Transport", accountId: "acc-checking", date: "2026-12-09", amount: -3990, status: "completed", method: "Apple Pay" },
  { id: "tx-23", merchant: "Northwind Supply", category: "Shopping", accountId: "acc-business", date: "2026-12-09", amount: -347200, status: "pending", method: "Card", note: "Declined · card frozen" },
  { id: "tx-24", merchant: "Apple", category: "Subscriptions", accountId: "acc-checking", date: "2026-12-09", amount: -837, status: "completed", method: "Card", note: "iCloud 200GB" },
  { id: "tx-25", merchant: "Gloria Jean's", category: "Dining", accountId: "acc-checking", date: "2026-12-10", amount: -1890, status: "completed", method: "Apple Pay" },
  { id: "tx-26", merchant: "Northwind Market", category: "Groceries", accountId: "acc-checking", date: "2026-12-10", amount: -23610, status: "completed", method: "Card" },
  { id: "tx-27", merchant: "Careem", category: "Transport", accountId: "acc-checking", date: "2026-12-10", amount: -5152, status: "completed", method: "Apple Pay" },
  { id: "tx-28", merchant: "K-Electric", category: "Utilities", accountId: "acc-checking", date: "2026-12-07", amount: -26992, status: "completed", method: "ACH" },
  { id: "tx-29", merchant: "PTCL", category: "Utilities", accountId: "acc-checking", date: "2026-12-07", amount: -22397, status: "completed", method: "ACH" },
  { id: "tx-30", merchant: "Savings Vault Auto-transfer", category: "Transfer", accountId: "acc-checking", date: "2026-12-07", amount: -140000, status: "completed", method: "Transfer", note: "Monthly savings" },
  { id: "tx-31", merchant: "Interest earned", category: "Interest", accountId: "acc-savings", date: "2026-11-30", amount: 11810, status: "completed", method: "ACH" },
  { id: "tx-32", merchant: "Meridian Labs Payroll", category: "Income", accountId: "acc-checking", date: "2026-11-15", amount: 1792000, status: "completed", method: "Direct deposit" },
  { id: "tx-33", merchant: "Fieldstone Residences", category: "Housing", accountId: "acc-checking", date: "2026-11-01", amount: -588000, status: "completed", method: "ACH" },
  { id: "tx-34", merchant: "Sapphire", category: "Shopping", accountId: "acc-checking", date: "2026-11-22", amount: -26880, status: "completed", method: "Card" },
  { id: "tx-35", merchant: "Serena Hotel", category: "Travel", accountId: "acc-checking", date: "2026-11-18", amount: -59360, status: "completed", method: "Card", note: "2 nights · Murree" },
  { id: "tx-36", merchant: "Sable Coffee Roasters", category: "Dining", accountId: "acc-checking", date: "2026-11-17", amount: -2660, status: "completed", method: "Apple Pay" },
  { id: "tx-37", merchant: "Gamma Software", category: "Income", accountId: "acc-business", date: "2026-11-20", amount: 896000, status: "completed", method: "ACH", note: "Q4 milestone" },
  { id: "tx-38", merchant: "The Hive", category: "Housing", accountId: "acc-business", date: "2026-11-01", amount: -109200, status: "completed", method: "ACH", note: "Studio membership" },
  { id: "tx-39", merchant: "Linear", category: "Software", accountId: "acc-business", date: "2026-11-12", amount: -2240, status: "completed", method: "Card" },
  { id: "tx-40", merchant: "Vercel", category: "Software", accountId: "acc-business", date: "2026-11-12", amount: -5600, status: "completed", method: "Card" },
  { id: "tx-41", merchant: "Refund · PIA", category: "Refund", accountId: "acc-checking", date: "2026-11-09", amount: 24752, status: "completed", method: "Card", note: "Fare difference" },
  { id: "tx-42", merchant: "Fitness First", category: "Health", accountId: "acc-checking", date: "2026-11-05", amount: -60200, status: "completed", method: "Card" },
  { id: "tx-43", merchant: "Wedding gift · P. Raman", category: "Transfer", accountId: "acc-checking", date: "2026-11-02", amount: -70000, status: "completed", method: "Transfer" },
  { id: "tx-44", merchant: "Dividend · VTI", category: "Income", accountId: "acc-investment", date: "2026-11-25", amount: 36008, status: "completed", method: "ACH" },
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
