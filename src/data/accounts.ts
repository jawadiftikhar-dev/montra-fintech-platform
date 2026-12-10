export type AccountType = "checking" | "savings" | "business" | "investment";

export type Account = {
  id: string;
  name: string;
  institution: string;
  type: AccountType;
  last4: string;
  balance: number;
  available: number;
  change: number;
  currency: "USD";
  tone: "lime" | "sky" | "violet" | "sand";
  trend: number[];
};

export const accounts: Account[] = [
  {
    id: "acc-checking",
    name: "Everyday Checking",
    institution: "MONTRA",
    type: "checking",
    last4: "4021",
    balance: 12480.32,
    available: 12180.32,
    change: 2.4,
    currency: "USD",
    tone: "lime",
    trend: [82, 84, 83, 88, 86, 91, 89, 94, 92, 96, 95, 99],
  },
  {
    id: "acc-savings",
    name: "High-Yield Savings",
    institution: "MONTRA",
    type: "savings",
    last4: "7734",
    balance: 48250,
    available: 48250,
    change: 4.1,
    currency: "USD",
    tone: "sky",
    trend: [64, 66, 67, 69, 70, 73, 74, 77, 80, 82, 84, 88],
  },
  {
    id: "acc-business",
    name: "Business Operating",
    institution: "MONTRA",
    type: "business",
    last4: "1188",
    balance: 23910.75,
    available: 22410.75,
    change: -1.2,
    currency: "USD",
    tone: "violet",
    trend: [92, 88, 91, 86, 84, 88, 82, 85, 80, 78, 82, 79],
  },
  {
    id: "acc-investment",
    name: "Investment Portfolio",
    institution: "MONTRA Invest",
    type: "investment",
    last4: "5560",
    balance: 44180.1,
    available: 44180.1,
    change: 6.8,
    currency: "USD",
    tone: "sand",
    trend: [58, 60, 59, 63, 66, 64, 69, 72, 70, 76, 80, 84],
  },
];

export const totalBalance = accounts.reduce((sum, account) => sum + account.balance, 0);

export const accountTypeLabels: Record<AccountType, string> = {
  checking: "Checking",
  savings: "Savings",
  business: "Business",
  investment: "Investments",
};
