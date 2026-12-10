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
      <div className="flex h-full flex-col">
        <div className="flex-1">
          {dashboardNav.map((group) => (
            <div key={group.group} className="mb-5">
              <p className="mb-2 px-2 text-[0.5625rem] font-semibold uppercase tracking-[0.16em] text-muted">
                {group.group}
              </p>
              <ul className="space-y-0.5">
                {group.items.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileNavOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center gap-3 rounded-md px-2.5 py-2.5 text-sm font-medium transition-colors",
                          active
                            ? "bg-raised text-ink"
                            : "text-muted hover:bg-raised/60 hover:text-ink",
                        )}
                      >
                        <item.icon className="h-4 w-4" aria-hidden />
                        <span className="flex-1">{item.label}</span>
                        <ChevronRight className="h-3 w-3 text-muted/50" aria-hidden />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-4 border-t border-line pt-4">
          <div className="flex items-center gap-2.5">
            <Avatar name="Jordan Ellis" size="sm" tone="accent" />
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold">Jordan Ellis</p>
              <p className="truncate text-[0.625rem] text-muted">Pro · Personal</p>
            </div>
          </div>
          <p className="mt-4 rounded-md border border-line bg-bg/60 p-3 text-[0.625rem] leading-relaxed text-muted">
            Demo workspace. Sample data only, no real accounts or money.
          </p>
        </div>
      </div>
    </Drawer>
  );
}
