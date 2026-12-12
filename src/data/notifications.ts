export type NotificationCategory =
  | "transactions"
  | "security"
  | "product"
  | "insights";

export type MontraNotification = {
  id: string;
  title: string;
  body: string;
  category: NotificationCategory;
  date: string;
  read: boolean;
};

export const notifications: MontraNotification[] = [
  {
    id: "ntf-1",
    title: "Large purchase on Obsidian Debit",
    body: "Rs 235,760.00 at Aurelle Home was approved. Tap to review or dispute.",
    category: "transactions",
    date: "2026-12-10T09:42:00",
    read: false,
  },
  {
    id: "ntf-2",
    title: "New sign-in from Chrome",
    body: "Lahore, PK · 08:14 PKT. If this wasn't you, secure your account.",
    category: "security",
    date: "2026-12-10T08:14:00",
    read: false,
  },
  {
    id: "ntf-3",
    title: "You're 78% through Dining out",
    body: "Rs 75,040 of your Rs 89,600 budget is spent with 21 days left this month.",
    category: "insights",
    date: "2026-12-09T17:05:00",
    read: false,
  },
  {
    id: "ntf-4",
    title: "Frost Business card frozen",
    body: "A Rs 347,200 charge at Northwind Supply was declined while frozen.",
    category: "security",
    date: "2026-12-09T11:28:00",
    read: true,
  },
  {
    id: "ntf-5",
    title: "Payment received",
    body: "Halcyon Studio sent Rs 518,000.00 for INV-0231. It's in Everyday Checking.",
    category: "transactions",
    date: "2026-12-08T16:44:00",
    read: true,
  },
  {
    id: "ntf-6",
    title: "Scheduled transfers this week",
    body: "Three transfers totalling Rs 599,200 are queued for Dec 12.",
    category: "product",
    date: "2026-12-08T09:00:00",
    read: true,
  },
  {
    id: "ntf-7",
    title: "Your monthly statement is ready",
    body: "November's statement for all four accounts is available to download.",
    category: "product",
    date: "2026-12-06T07:30:00",
    read: true,
  },
  {
    id: "ntf-8",
    title: "Subscription price increased",
    body: "Figma Pro will bill Rs 4,480.00 monthly starting Dec 18, up from Rs 3,360.00.",
    category: "insights",
    date: "2026-12-05T13:12:00",
    read: true,
  },
];
