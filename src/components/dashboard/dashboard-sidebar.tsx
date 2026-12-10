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
      className={cn("dash-sidebar", sidebarCollapsed && "is-collapsed")}
    >
      <div className="dash-sidebar__head">
        {sidebarCollapsed ? (
          <Link href="/dashboard" aria-label="MONTRA dashboard">
            <LogoMark className="dash-sidebar__mark" />
          </Link>
        ) : (
          <Logo href="/dashboard" />
        )}
      </div>

      <nav className="dash-sidebar__nav">
        {dashboardNav.map((group) => (
          <div key={group.group} className="dash-sidebar__group">
            {!sidebarCollapsed && (
              <p className="dash-sidebar__group-label">{group.group}</p>
            )}
            <ul className="dash-sidebar__list">
              {group.items.map((item) => {
                const active = pathname === item.href;
                const badge =
                  item.badge === "notifications" && unread > 0 ? unread : null;
                const link = (
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn("dash-sidebar__link", active && "is-active")}
                  >
                    {active && (
                      <span aria-hidden className="dash-sidebar__indicator" />
                    )}
                    <item.icon className="dash-sidebar__icon" aria-hidden />
                    {!sidebarCollapsed && (
                      <>
                        <span className="dash-sidebar__label">{item.label}</span>
                        {badge && (
                          <span className="dash-sidebar__badge tabular">
                            {badge}
                          </span>
                        )}
                      </>
                    )}
                    {sidebarCollapsed && badge && (
                      <span className="dash-sidebar__dot" />
                    )}
                  </Link>
                );

                return (
                  <li key={item.href}>
                    {sidebarCollapsed ? (
                      <Tooltip label={item.label} className="dash-sidebar__tooltip">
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

      <div className="dash-sidebar__foot">
        {!sidebarCollapsed && (
          <div className="dash-sidebar__demo">
            <p className="dash-sidebar__demo-title">
              <span className="dash-sidebar__demo-dot" aria-hidden />
              Demo workspace
            </p>
            <p className="dash-sidebar__demo-text">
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
              className="dash-sidebar__user"
            >
              <Avatar name="Jordan Ellis" size="sm" tone="accent" />
              {!sidebarCollapsed && (
                <>
                  <span className="dash-sidebar__user-meta">
                    <span className="dash-sidebar__user-name">
                      Jordan Ellis
                    </span>
                    <span className="dash-sidebar__user-plan">
                      Pro · Personal
                    </span>
                  </span>
                  <ChevronsUpDown className="dash-sidebar__chevrons" aria-hidden />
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
          className="dash-sidebar__collapse"
        >
          {sidebarCollapsed ? (
            <PanelLeftOpen className="dash-sidebar__collapse-icon" aria-hidden />
          ) : (
            <>
              <PanelLeftClose className="dash-sidebar__collapse-icon" aria-hidden />
              <span>Collapse sidebar</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
