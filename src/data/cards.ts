export type CardTone = "obsidian" | "lime" | "frost";

export type MontraCard = {
  id: string;
  name: string;
  type: "physical" | "virtual";
  network: "Visa" | "Mastercard";
  last4: string;
  expiry: string;
  holder: string;
  frozen: boolean;
  limit: number;
  spent: number;
  tone: CardTone;
  accountId: string;
};

export const cards: MontraCard[] = [
  {
    id: "card-obsidian",
    name: "Obsidian Debit",
    type: "physical",
    network: "Visa",
    last4: "4412",
    expiry: "08/29",
    holder: "Jordan Ellis",
    frozen: false,
    limit: 3500,
    spent: 1284.4,
    tone: "obsidian",
    accountId: "acc-checking",
  },
  {
    id: "card-lime",
    name: "Lime Virtual",
    type: "virtual",
    network: "Visa",
    last4: "8871",
    expiry: "03/28",
    holder: "Jordan Ellis",
    frozen: false,
    limit: 1500,
    spent: 312.18,
    tone: "lime",
    accountId: "acc-checking",
  },
  {
    id: "card-frost",
    name: "Frost Business",
    type: "physical",
    network: "Mastercard",
    last4: "2290",
    expiry: "11/28",
    holder: "Meridian Labs",
    frozen: true,
    limit: 8000,
    spent: 4210.65,
    tone: "frost",
    accountId: "acc-business",
  },
];
