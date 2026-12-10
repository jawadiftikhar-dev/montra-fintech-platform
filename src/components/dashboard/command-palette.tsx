"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChartLine,
  CornerDownLeft,
  Search,
  Send,
  Settings,
  Snowflake,
  Target,
} from "lucide-react";
import { useUiStore } from "@/stores/ui-store";
import { dashboardNav } from "./nav-config";
import { cn } from "@/lib/utils";

export function CommandPalette() {
  const { commandOpen, setCommandOpen } = useUiStore();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = useMemo(
    () => [
      ...dashboardNav.flatMap((group) =>
        group.items.map((item) => ({
          label: item.label,
          group: "Navigate" as const,
          href: item.href,
          icon: item.icon,
        })),
      ),
      ...[
        { label: "Send money", href: "/dashboard/payments", icon: Send },
        { label: "Create a budget", href: "/dashboard/budgets", icon: Target },
        { label: "Freeze a card", href: "/dashboard/cards", icon: Snowflake },
        { label: "View analytics", href: "/dashboard/analytics", icon: ChartLine },
        { label: "Account settings", href: "/dashboard/settings", icon: Settings },
      ].map((action) => ({ ...action, group: "Actions" as const })),
    ],
    [],
  );

  const filtered = commands.filter((command) =>
    command.label.toLowerCase().includes(query.trim().toLowerCase()),
  );

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen(!commandOpen);
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [commandOpen, setCommandOpen]);

  useEffect(() => {
    if (!commandOpen) return;
    setQuery("");
    setActive(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 30);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previous;
    };
  }, [commandOpen]);

  useEffect(() => setActive(0), [query]);

  function run(href: string) {
    setCommandOpen(false);
    router.push(href);
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Escape") setCommandOpen(false);
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((value) => Math.min(value + 1, filtered.length - 1));
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((value) => Math.max(value - 1, 0));
    }
    if (event.key === "Enter" && filtered[active]) {
      event.preventDefault();
      run(filtered[active].href);
    }
  }

  return (
    <AnimatePresence>
      {commandOpen && (
        <div
          className="fixed inset-0 z-[95] flex items-start justify-center px-4 pt-[12vh]"
          onKeyDown={onKeyDown}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setCommandOpen(false)}
            className="absolute inset-0 bg-black/45 backdrop-blur-[3px]"
            aria-hidden
          />
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.985 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            className="relative w-full max-w-lg overflow-hidden rounded-lg border border-line bg-surface shadow-lift"
          >
            <div className="flex items-center gap-2.5 border-b border-line px-4">
              <Search className="h-4 w-4 text-muted" aria-hidden />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search pages and actions…"
                aria-label="Search commands"
                className="h-12 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-muted"
              />
              <kbd className="rounded-sm border border-line bg-raised px-1.5 py-0.5 text-[0.5625rem] text-muted">
                ESC
              </kbd>
            </div>

            <div className="max-h-[45vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center text-xs text-muted">
                  Nothing matches &ldquo;{query}&rdquo;.
                </p>
              ) : (
                (["Navigate", "Actions"] as const).map((group) => {
                  const items = filtered.filter((item) => item.group === group);
                  if (items.length === 0) return null;
                  return (
                    <div key={group} className="mb-1 last:mb-0">
                      <p className="px-2.5 py-1.5 text-[0.5625rem] font-semibold uppercase tracking-[0.14em] text-muted">
                        {group}
                      </p>
                      {items.map((item) => {
                        const index = filtered.indexOf(item);
                        return (
                          <button
                            key={`${item.group}-${item.label}`}
                            type="button"
                            onMouseEnter={() => setActive(index)}
                            onClick={() => run(item.href)}
                            className={cn(
                              "flex w-full items-center gap-3 rounded-sm px-2.5 py-2 text-left text-[0.8125rem] transition-colors",
                              index === active
                                ? "bg-raised text-ink"
                                : "text-muted hover:bg-raised/60 hover:text-ink",
                            )}
                          >
                            <item.icon className="h-3.5 w-3.5" aria-hidden />
                            <span className="flex-1">{item.label}</span>
                            {index === active && (
                              <CornerDownLeft className="h-3 w-3 text-muted" aria-hidden />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-line bg-bg/50 px-4 py-2 text-[0.5625rem] text-muted">
              <span className="flex gap-3">
                <span>↑↓ to move</span>
                <span>↵ to open</span>
              </span>
              <span>MONTRA demo</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
