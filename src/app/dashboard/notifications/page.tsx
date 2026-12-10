"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeftRight,
  BellOff,
  CheckCheck,
  Megaphone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Tabs } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/states";
import { useToast } from "@/components/ui/toast";
import { useBankStore } from "@/stores/bank-store";
import { notifications, type NotificationCategory } from "@/data/notifications";
import { formatDate } from "@/lib/utils";

const categoryMeta: Record<
  NotificationCategory,
  { icon: typeof ShieldCheck; label: string; href: string; action: string }
> = {
  transactions: {
    icon: ArrowLeftRight,
    label: "Transactions",
    href: "/dashboard/transactions",
    action: "Review activity",
  },
  security: {
    icon: ShieldCheck,
    label: "Security",
    href: "/dashboard/settings",
    action: "Review security",
  },
  insights: {
    icon: Sparkles,
    label: "Insights",
    href: "/dashboard/analytics",
    action: "Open analytics",
  },
  product: {
    icon: Megaphone,
    label: "Product",
    href: "/dashboard",
    action: "Go to overview",
  },
};

function formatDateTime(iso: string) {
  const time = iso.slice(11, 16);
  return `${formatDate(iso)} · ${time}`;
}

export default function NotificationsPage() {
  const { toast } = useToast();
  const [filter, setFilter] = useState("all");
  const read = useBankStore((state) => state.readNotifications);
  const setNotificationRead = useBankStore((state) => state.setNotificationRead);
  const markAll = useBankStore((state) => state.markAllNotificationsRead);

  const unread = notifications.filter((item) => !read.includes(item.id)).length;

  const filtered = useMemo(() => {
    const sorted = [...notifications].sort((a, b) => b.date.localeCompare(a.date));
    if (filter === "all") return sorted;
    if (filter === "unread") return sorted.filter((item) => !read.includes(item.id));
    return sorted.filter((item) => item.category === filter);
  }, [filter, read]);

  const tabs = [
    { id: "all", label: "All", count: notifications.length },
    { id: "unread", label: "Unread", count: unread },
    { id: "transactions", label: "Transactions" },
    { id: "security", label: "Security" },
    { id: "insights", label: "Insights" },
    { id: "product", label: "Product" },
  ];

  return (
    <div>
      <PageHeader
        eyebrow={unread > 0 ? `${unread} unread` : "All caught up"}
        title="Notifications"
        description="Transaction alerts, security events and the occasional considered product note."
        actions={
          <>
            <Button
              variant="outline"
              size="sm"
              disabled={unread === 0}
              onClick={() => {
                markAll();
                toast({ title: "All notifications marked read", variant: "info" });
              }}
            >
              <CheckCheck className="h-3.5 w-3.5" aria-hidden />
              Mark all read
            </Button>
            <Link
              href="/dashboard/settings"
              className="inline-flex h-9 items-center rounded-pill px-3 text-xs font-medium text-muted transition-colors hover:text-ink"
            >
              Preferences
            </Link>
          </>
        }
      />

      <div className="overflow-x-auto pb-1 no-scrollbar">
        <Tabs ariaLabel="Notification filters" tabs={tabs} value={filter} onChange={setFilter} />
      </div>

      <div className="mt-4 overflow-hidden rounded-lg border border-line bg-surface">
        <div className="flex items-center justify-between border-b border-line px-5 py-3">
          <p className="text-[0.625rem] uppercase tracking-[0.12em] text-muted">
            {tabs.find((tab) => tab.id === filter)?.label ?? "All"} · {filtered.length}
          </p>
          <span className="text-[0.5625rem] text-muted">Newest first</span>
        </div>

        {filtered.length === 0 ? (
          <div className="p-4">
            <EmptyState
              title={filter === "unread" ? "Nothing unread" : "No notifications here"}
              description={
                filter === "unread"
                  ? "You have read everything. New activity will appear here."
                  : "Try another category, or check back after your next transaction."
              }
              icon={BellOff}
              action={
                <Button variant="outline" size="sm" onClick={() => setFilter("all")}>
                  View all
                </Button>
              }
            />
          </div>
        ) : (
          <ul className="divide-y divide-line/70">
            {filtered.map((item) => {
              const meta = categoryMeta[item.category];
              const isRead = read.includes(item.id);
              const Icon = meta.icon;
              return (
                <li
                  key={item.id}
                  className={`relative flex gap-3.5 px-5 py-4 transition-colors ${
                    isRead ? "" : "bg-accent/[0.035]"
                  }`}
                >
                  {!isRead && (
                    <span
                      aria-hidden
                      className="absolute inset-y-0 left-0 w-0.5 bg-accent"
                    />
                  )}
                  <span
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                      isRead ? "bg-raised text-muted" : "bg-accent/15 text-accent-text"
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
                      <p className={`text-[0.8125rem] ${isRead ? "font-medium text-ink/80" : "font-semibold text-ink"}`}>
                        {item.title}
                        {!isRead && (
                          <span className="ml-2 inline-block rounded-pill bg-accent px-1.5 py-0.5 align-middle text-[0.5rem] font-bold uppercase tracking-wider text-accent-ink">
                            New
                          </span>
                        )}
                      </p>
                      <span className="whitespace-nowrap text-[0.5625rem] tabular text-muted">
                        {formatDateTime(item.date)}
                      </span>
                    </div>
                    <p className="mt-1 text-[0.6875rem] leading-relaxed text-muted">
                      {item.body}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
                      <Link
                        href={meta.href}
                        className="text-[0.625rem] font-medium text-ink underline decoration-accent underline-offset-4"
                      >
                        {meta.action}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setNotificationRead(item.id, !isRead)}
                        className="text-[0.625rem] text-muted transition-colors hover:text-ink"
                      >
                        {isRead ? "Mark unread" : "Mark read"}
                      </button>
                      <span className="text-[0.5625rem] uppercase tracking-wider text-muted">
                        {meta.label}
                      </span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <p className="mt-4 text-[0.625rem] leading-relaxed text-muted">
        Read state lives in this demo session and resets on refresh. In the
        product it syncs across devices.
      </p>
    </div>
  );
}
