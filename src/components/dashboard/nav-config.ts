import {
  ArrowLeftRight,
  Bell,
  ChartLine,
  CreditCard,
  Landmark,
  LayoutDashboard,
  Send,
  Settings,
  Target,
} from "lucide-react";

export type DashboardNavItem = {
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
  badge?: "notifications";
};

export const dashboardNav: {
  group: string;
  items: DashboardNavItem[];
}[] = [
  {
    group: "Workspace",
    items: [
      { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
      { href: "/dashboard/accounts", label: "Accounts", icon: Landmark },
      { href: "/dashboard/transactions", label: "Transactions", icon: ArrowLeftRight },
      { href: "/dashboard/payments", label: "Payments", icon: Send },
    ],
  },
  {
    group: "Manage",
    items: [
      { href: "/dashboard/cards", label: "Cards", icon: CreditCard },
      { href: "/dashboard/budgets", label: "Budgets", icon: Target },
      { href: "/dashboard/analytics", label: "Analytics", icon: ChartLine },
    ],
  },
  {
    group: "System",
    items: [
      { href: "/dashboard/notifications", label: "Notifications", icon: Bell, badge: "notifications" },
      { href: "/dashboard/settings", label: "Settings", icon: Settings },
    ],
  },
];

export const dashboardTitles: Record<string, { title: string; crumb: string }> = {
  "/dashboard": { title: "Overview", crumb: "Overview" },
  "/dashboard/accounts": { title: "Accounts", crumb: "Accounts" },
  "/dashboard/transactions": { title: "Transactions", crumb: "Transactions" },
  "/dashboard/payments": { title: "Payments", crumb: "Payments" },
  "/dashboard/cards": { title: "Cards", crumb: "Cards" },
  "/dashboard/budgets": { title: "Budgets", crumb: "Budgets" },
  "/dashboard/analytics": { title: "Analytics", crumb: "Analytics" },
  "/dashboard/notifications": { title: "Notifications", crumb: "Notifications" },
  "/dashboard/settings": { title: "Settings", crumb: "Settings" },
};
