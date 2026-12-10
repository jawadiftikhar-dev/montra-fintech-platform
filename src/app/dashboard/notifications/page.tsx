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
              <CheckCheck className="dash-btn-icon" aria-hidden />
              Mark all read
            </Button>
            <Link href="/dashboard/settings" className="dash-ghost-link">
              Preferences
            </Link>
          </>
        }
      />

      <div className="dash-notifications__tabs">
        <Tabs ariaLabel="Notification filters" tabs={tabs} value={filter} onChange={setFilter} />
      </div>

      <div className="dash-notifications">
        <div className="dash-notifications__head">
          <p className="dash-notifications__label">
            {tabs.find((tab) => tab.id === filter)?.label ?? "All"} · {filtered.length}
          </p>
          <span className="dash-notifications__order">Newest first</span>
        </div>

        {filtered.length === 0 ? (
          <div className="dash-notifications__empty">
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
          <ul className="dash-notifications__list">
            {filtered.map((item) => {
              const meta = categoryMeta[item.category];
              const isRead = read.includes(item.id);
              const Icon = meta.icon;
              return (
                <li
                  key={item.id}
                  className={`dash-notifications__item ${isRead ? "" : "is-unread"}`}
                >
                  {!isRead && (
                    <span
                      aria-hidden
                      className="dash-notifications__unread-bar"
                    />
                  )}
                  <span className="dash-notifications__icon">
                    <Icon className="dash-notifications__icon-glyph" aria-hidden />
                  </span>
                  <div className="dash-notifications__body">
                    <div className="dash-notifications__title-row">
                      <p className="dash-notifications__title">
                        {item.title}
                        {!isRead && (
                          <span className="dash-notifications__new">
                            New
                          </span>
                        )}
                      </p>
                      <span className="dash-notifications__date tabular">
                        {formatDateTime(item.date)}
                      </span>
                    </div>
                    <p className="dash-notifications__text">
                      {item.body}
                    </p>
                    <div className="dash-notifications__actions">
                      <Link
                        href={meta.href}
                        className="dash-notifications__action"
                      >
                        {meta.action}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setNotificationRead(item.id, !isRead)}
                        className="dash-notifications__toggle"
                      >
                        {isRead ? "Mark unread" : "Mark read"}
                      </button>
                      <span className="dash-notifications__category">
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

      <p className="dash-notifications__note">
        Read state lives in this demo session and resets on refresh. In the
        product it syncs across devices.
      </p>
    </div>
  );
}
