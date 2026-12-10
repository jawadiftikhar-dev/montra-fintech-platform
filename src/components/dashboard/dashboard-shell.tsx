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
    <div className="min-h-dvh bg-bg">
      <a
        href="#dashboard-main"
        className="fixed left-4 top-4 z-[120] -translate-y-24 rounded-pill bg-ink px-4 py-2 text-sm font-medium text-bg transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <DashboardSidebar />
      <MobileNav />
      <div
        className={cn(
          "flex min-h-dvh flex-col transition-[padding-left] duration-300 ease-out",
          collapsed ? "lg:pl-[4.75rem]" : "lg:pl-[16.5rem]",
        )}
      >
        <DashboardTopbar />
        <main id="dashboard-main" className="flex-1 px-4 py-5 sm:px-6 lg:px-8">
          {children}
        </main>
        <footer className="mt-4 border-t border-line px-4 py-4 text-[0.625rem] text-muted sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span>MONTRA demo workspace · Illustrative data only</span>
            <span>No real bank accounts connected · No money moves</span>
          </div>
        </footer>
      </div>
      <CommandPalette />
    </div>
  );
}
