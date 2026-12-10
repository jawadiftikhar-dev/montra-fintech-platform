"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { Drawer } from "@/components/ui/drawer";
import { Avatar } from "@/components/ui/avatar";
import { useUiStore } from "@/stores/ui-store";
import { dashboardNav } from "./nav-config";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const pathname = usePathname();
  const { mobileNavOpen, setMobileNavOpen } = useUiStore();

  return (
    <Drawer
      open={mobileNavOpen}
      onClose={() => setMobileNavOpen(false)}
      title="Workspace"
      side="left"
    >
      <div className="dash-mobile">
        <div className="dash-mobile__body">
          {dashboardNav.map((group) => (
            <div key={group.group} className="dash-mobile__group">
              <p className="dash-mobile__group-label">{group.group}</p>
              <ul className="dash-mobile__list">
                {group.items.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileNavOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn("dash-mobile__link", active && "is-active")}
                      >
                        <item.icon className="dash-mobile__icon" aria-hidden />
                        <span className="dash-mobile__label">{item.label}</span>
                        <ChevronRight className="dash-mobile__chevron" aria-hidden />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <div className="dash-mobile__foot">
          <div className="dash-mobile__user">
            <Avatar name="Jordan Ellis" size="sm" tone="accent" />
            <div className="dash-mobile__user-meta">
              <p className="dash-mobile__user-name">Jordan Ellis</p>
              <p className="dash-mobile__user-plan">Pro · Personal</p>
            </div>
          </div>
          <p className="dash-mobile__note">
            Demo workspace. Sample data only, no real accounts or money.
          </p>
        </div>
      </div>
    </Drawer>
  );
}
