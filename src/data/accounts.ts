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
  currency: "PKR";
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
    balance: 3494490,
    available: 3410490,
    change: 2.4,
    currency: "PKR",
    tone: "lime",
    trend: [82, 84, 83, 88, 86, 91, 89, 94, 92, 96, 95, 99],
  },
  {
    id: "acc-savings",
    name: "High-Yield Savings",
    institution: "MONTRA",
    type: "savings",
    last4: "7734",
    balance: 13510000,
    available: 13510000,
    change: 4.1,
    currency: "PKR",
    tone: "sky",
    trend: [64, 66, 67, 69, 70, 73, 74, 77, 80, 82, 84, 88],
  },
  {
    id: "acc-business",
    name: "Business Operating",
    institution: "MONTRA",
    type: "business",
    last4: "1188",
    balance: 6695010,
    available: 6275010,
    change: -1.2,
    currency: "PKR",
    tone: "violet",
    trend: [92, 88, 91, 86, 84, 88, 82, 85, 80, 78, 82, 79],
  },
  {
    id: "acc-investment",
    name: "Investment Portfolio",
    institution: "MONTRA Invest",
    type: "investment",
    last4: "5560",
    balance: 12370428,
    available: 12370428,
    change: 6.8,
    currency: "PKR",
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
