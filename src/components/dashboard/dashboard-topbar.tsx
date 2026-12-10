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
    <header className="dash-topbar">
      <button
        type="button"
        onClick={() => setMobileNavOpen(true)}
        aria-label="Open navigation"
        className="dash-topbar__menu"
      >
        <Menu className="dash-topbar__menu-icon" aria-hidden />
      </button>

      <div className="dash-topbar__crumbs">
        <span className="dash-topbar__crumb-root">Workspace</span>
        <ChevronRight className="dash-topbar__crumb-sep" aria-hidden />
        <span className="dash-topbar__crumb">{route.crumb}</span>
      </div>

      <button
        type="button"
        onClick={() => setCommandOpen(true)}
        className="dash-topbar__search"
      >
        <Search className="dash-topbar__search-icon" aria-hidden />
        Search
        <kbd className="dash-topbar__kbd">⌘K</kbd>
      </button>

      <span className="dash-topbar__demo">
        <span className="dash-topbar__demo-dot" aria-hidden />
        Demo data
      </span>

      <ThemeToggle />

      <Link
        href="/dashboard/notifications"
        aria-label={`Notifications${unread > 0 ? `, ${unread} unread` : ""}`}
        className="dash-topbar__bell"
      >
        <Bell className="dash-topbar__bell-icon" aria-hidden />
        {unread > 0 && (
          <span aria-hidden className="dash-topbar__bell-dot" />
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
            className="dash-topbar__avatar"
          >
            <Avatar name="Jordan Ellis" size="sm" tone="accent" />
          </button>
        )}
      >
        {(close) => (
          <>
            <div className="dash-topbar__profile">
              <p className="dash-topbar__profile-name">Jordan Ellis</p>
              <p className="dash-topbar__profile-email">jordan@meridianlabs.co</p>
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
