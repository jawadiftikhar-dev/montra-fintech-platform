"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  ChevronRight,
  LogOut,
  Menu,
  Search,
  Settings,
  User,
} from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Avatar } from "@/components/ui/avatar";
import {
  Dropdown,
  DropdownItem,
  DropdownSeparator,
} from "@/components/ui/dropdown";
import { useUiStore } from "@/stores/ui-store";
import { useBankStore } from "@/stores/bank-store";
import { notifications } from "@/data/notifications";
import { dashboardTitles } from "./nav-config";

export function DashboardTopbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { setMobileNavOpen, setCommandOpen } = useUiStore();
  const readNotifications = useBankStore((state) => state.readNotifications);
  const unread = notifications.filter(
    (notification) => !readNotifications.includes(notification.id),
  ).length;
  const route = dashboardTitles[pathname] ?? {
    title: "Workspace",
    crumb: "Workspace",
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-2 border-b border-line bg-bg/80 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={() => setMobileNavOpen(true)}
        aria-label="Open navigation"
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-raised lg:hidden"
      >
        <Menu className="h-4 w-4" aria-hidden />
      </button>

      <div className="flex min-w-0 flex-1 items-center gap-1.5 text-xs">
        <span className="hidden text-muted sm:inline">Workspace</span>
        <ChevronRight className="hidden h-3 w-3 text-muted/50 sm:inline" aria-hidden />
        <span className="truncate font-medium text-ink">{route.crumb}</span>
      </div>

      <button
        type="button"
        onClick={() => setCommandOpen(true)}
        className="hidden h-9 items-center gap-2 rounded-pill border border-line bg-surface px-3 text-xs text-muted transition-colors hover:text-ink md:flex"
      >
        <Search className="h-3.5 w-3.5" aria-hidden />
        Search
        <kbd className="ml-6 rounded-sm border border-line bg-raised px-1.5 py-0.5 font-sans text-[0.5625rem] text-muted">
          ⌘K
        </kbd>
      </button>

      <span className="hidden items-center gap-1.5 rounded-pill border border-line px-2.5 py-1 text-[0.5625rem] font-medium uppercase tracking-[0.08em] text-muted xl:flex">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
        Demo data
      </span>

      <ThemeToggle />

      <Link
        href="/dashboard/notifications"
        aria-label={`Notifications${unread > 0 ? `, ${unread} unread` : ""}`}
        className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-raised"
      >
        <Bell className="h-4 w-4" aria-hidden />
        {unread > 0 && (
          <span
            aria-hidden
            className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-accent ring-2 ring-bg"
          />
        )}
      </Link>

      <Dropdown
        trigger={({ toggle, id }) => (
          <button
            type="button"
            id={id}
            onClick={toggle}
            aria-haspopup="menu"
            aria-label="Account menu"
            className="rounded-full transition-opacity hover:opacity-85"
          >
            <Avatar name="Jordan Ellis" size="sm" tone="accent" />
          </button>
        )}
      >
        {(close) => (
          <>
            <div className="px-2.5 py-2">
              <p className="text-xs font-semibold">Jordan Ellis</p>
              <p className="text-[0.625rem] text-muted">jordan@meridianlabs.co</p>
            </div>
            <DropdownSeparator />
            <DropdownItem
              icon={User}
              onClick={() => {
                close();
                router.push("/dashboard/settings");
              }}
            >
              Profile
            </DropdownItem>
            <DropdownItem
              icon={Settings}
              onClick={() => {
                close();
                router.push("/dashboard/settings");
              }}
            >
              Settings
            </DropdownItem>
            <DropdownSeparator />
            <DropdownItem
              icon={LogOut}
              danger
              onClick={() => {
                close();
                router.push("/login");
              }}
            >
              Sign out
            </DropdownItem>
          </>
        )}
      </Dropdown>
    </header>
  );
}
