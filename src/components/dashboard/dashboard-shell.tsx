"use client";

import type { ReactNode } from "react";
import { DashboardSidebar } from "./dashboard-sidebar";
import { DashboardTopbar } from "./dashboard-topbar";
import { MobileNav } from "./mobile-nav";
import { CommandPalette } from "./command-palette";
import { useUiStore } from "@/stores/ui-store";
import { cn } from "@/lib/utils";

export function DashboardShell({ children }: { children: ReactNode }) {
  const collapsed = useUiStore((state) => state.sidebarCollapsed);

  return (
    <div className="dash-app">
      <a href="#dashboard-main" className="skip-link">
        Skip to content
      </a>
      <DashboardSidebar />
      <MobileNav />
      <div className={cn("dash-frame", collapsed && "is-collapsed")}>
        <DashboardTopbar />
        <main id="dashboard-main" className="dash-main">
          {children}
        </main>
        <footer className="dash-footer">
          <div className="dash-footer__inner">
            <span>MONTRA demo workspace · Illustrative data only</span>
            <span>No real bank accounts connected · No money moves</span>
          </div>
        </footer>
      </div>
      <CommandPalette />
    </div>
  );
}
