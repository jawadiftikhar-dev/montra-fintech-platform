"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronsUpDown,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  User,
} from "lucide-react";
import { Logo, LogoMark } from "@/components/ui/logo";
import { Tooltip } from "@/components/ui/tooltip";
import { Avatar } from "@/components/ui/avatar";
import {
  Dropdown,
  DropdownItem,
  DropdownSeparator,
} from "@/components/ui/dropdown";
import { useUiStore } from "@/stores/ui-store";
import { useBankStore } from "@/stores/bank-store";
import { notifications } from "@/data/notifications";
import { dashboardNav } from "./nav-config";
import { cn } from "@/lib/utils";

export function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { sidebarCollapsed, toggleSidebar } = useUiStore();
  const readNotifications = useBankStore((state) => state.readNotifications);
  const unread = notifications.filter(
    (notification) => !readNotifications.includes(notification.id),
  ).length;

  return (
    <aside
      aria-label="Dashboard navigation"
      className={cn(
        "fixed inset-y-0 left-0 z-40 hidden flex-col border-r border-line bg-surface transition-[width] duration-300 ease-out lg:flex",
        sidebarCollapsed ? "w-[4.75rem]" : "w-[16.5rem]",
      )}
    >
      <div
        className={cn(
          "flex h-16 shrink-0 items-center border-b border-line px-4",
          sidebarCollapsed ? "justify-center px-0" : "justify-between",
        )}
      >
        {sidebarCollapsed ? (
          <Link href="/dashboard" aria-label="MONTRA dashboard">
            <LogoMark className="h-8 w-8" />
          </Link>
        ) : (
          <Logo href="/dashboard" />
        )}
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-5 no-scrollbar">
        {dashboardNav.map((group) => (
          <div key={group.group} className="mb-5 last:mb-0">
            {!sidebarCollapsed && (
              <p className="mb-2 px-3 text-[0.5625rem] font-semibold uppercase tracking-[0.16em] text-muted">
                {group.group}
              </p>
            )}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active = pathname === item.href;
                const badge =
                  item.badge === "notifications" && unread > 0 ? unread : null;
                const link = (
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group relative flex items-center gap-3 rounded-md py-2 text-[0.8125rem] font-medium transition-colors",
                      sidebarCollapsed ? "justify-center px-0" : "px-3",
                      active
                        ? "bg-raised text-ink"
                        : "text-muted hover:bg-raised/60 hover:text-ink",
                    )}
                  >
                    {active && (
                      <span
                        aria-hidden
                        className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-accent"
                      />
                    )}
                    <item.icon className="h-4 w-4 shrink-0" aria-hidden />
                    {!sidebarCollapsed && (
                      <>
                        <span className="flex-1">{item.label}</span>
                        {badge && (
                          <span className="rounded-full bg-accent px-1.5 py-0.5 text-[0.5625rem] font-bold leading-none text-accent-ink tabular">
                            {badge}
                          </span>
                        )}
                      </>
                    )}
                    {sidebarCollapsed && badge && (
                      <span className="absolute right-2 top-1.5 h-1.5 w-1.5 rounded-full bg-accent" />
                    )}
                  </Link>
                );

                return (
                  <li key={item.href}>
                    {sidebarCollapsed ? (
                      <Tooltip label={item.label} className="w-full">
                        {link}
                      </Tooltip>
                    ) : (
                      link
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="shrink-0 border-t border-line p-3">
        {!sidebarCollapsed && (
          <div className="mb-3 rounded-md border border-line bg-bg/60 p-3">
            <p className="flex items-center gap-1.5 text-[0.625rem] font-semibold">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
              Demo workspace
            </p>
            <p className="mt-1 text-[0.625rem] leading-relaxed text-muted">
              Sample data only. No real accounts or money.
            </p>
          </div>
        )}

        <Dropdown
          align="start"
          trigger={({ toggle, id }) => (
            <button
              type="button"
              id={id}
              onClick={toggle}
              aria-haspopup="menu"
              className={cn(
                "flex w-full items-center gap-2.5 rounded-md p-1.5 text-left transition-colors hover:bg-raised",
                sidebarCollapsed && "justify-center",
              )}
            >
              <Avatar name="Jordan Ellis" size="sm" tone="accent" />
              {!sidebarCollapsed && (
                <>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-semibold">
                      Jordan Ellis
                    </span>
                    <span className="block truncate text-[0.625rem] text-muted">
                      Pro · Personal
                    </span>
                  </span>
                  <ChevronsUpDown className="h-3.5 w-3.5 text-muted" aria-hidden />
                </>
              )}
            </button>
          )}
        >
          {(close) => (
            <>
              <DropdownItem
                icon={User}
                onClick={() => {
                  close();
                  router.push("/dashboard/settings");
                }}
              >
                Profile and settings
              </DropdownItem>
              <DropdownItem
                icon={Settings}
                onClick={() => {
                  close();
                  router.push("/dashboard/settings");
                }}
              >
                Preferences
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

        <button
          type="button"
          onClick={toggleSidebar}
          aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={cn(
            "mt-2 flex w-full items-center gap-2 rounded-md p-2 text-[0.6875rem] font-medium text-muted transition-colors hover:bg-raised hover:text-ink",
            sidebarCollapsed && "justify-center",
          )}
        >
          {sidebarCollapsed ? (
            <PanelLeftOpen className="h-4 w-4" aria-hidden />
          ) : (
            <>
              <PanelLeftClose className="h-4 w-4" aria-hidden />
              <span>Collapse sidebar</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
