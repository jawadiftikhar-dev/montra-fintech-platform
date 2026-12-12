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
    limit: 980000,
    spent: 359632,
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
    limit: 420000,
    spent: 87410,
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
    limit: 2240000,
    spent: 1178982,
    tone: "frost",
    accountId: "acc-business",
  },
];
