"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function FeaturesIndexNav({
  items,
}: {
  items: { slug: string; name: string; category: string }[];
}) {
  const [active, setActive] = useState(items[0]?.slug ?? "");

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.slug))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.slug === active),
  );

  return (
    <nav aria-label="Feature index" className="lg:sticky lg:top-28">
      <div className="flex items-center justify-between border-b border-line pb-3">
        <span className="text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-muted">
          Index
        </span>
        <span className="text-[0.625rem] tabular text-muted">
          {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </span>
      </div>
      <ol className="mt-2 hidden lg:block">
        {items.map((item, index) => {
          const isActive = item.slug === active;
          return (
            <li key={item.slug}>
              <a
                href={`#${item.slug}`}
                className={cn(
                  "group flex items-baseline gap-3 border-b border-line/60 py-2.5 text-[0.8125rem] transition-colors",
                  isActive ? "text-ink" : "text-muted hover:text-ink",
                )}
              >
                <span className="text-[0.5625rem] tabular text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 leading-snug">{item.name}</span>
                <span
                  aria-hidden
                  className={cn(
                    "h-1 w-1 rounded-full transition-colors",
                    isActive ? "bg-accent" : "bg-transparent group-hover:bg-line",
                  )}
                />
              </a>
            </li>
          );
        })}
      </ol>
      <div className="mt-5 hidden rounded-md border border-line bg-surface p-4 lg:block">
        <p className="text-[0.6875rem] font-semibold">See it in the app</p>
        <p className="mt-1 text-[0.6875rem] leading-relaxed text-muted">
          Every feature here exists in the dashboard demo.
        </p>
        <Link
          href="/dashboard"
          className="mt-3 inline-flex text-[0.6875rem] font-medium text-ink underline decoration-accent underline-offset-4"
        >
          Open the dashboard
        </Link>
      </div>
    </nav>
  );
}
