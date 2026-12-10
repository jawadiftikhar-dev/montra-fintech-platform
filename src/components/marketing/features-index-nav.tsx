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
    <nav aria-label="Feature index" className="feat-index-nav">
      <div className="feat-index-nav__head">
        <span className="feat-index-nav__label">
          Index
        </span>
        <span className="feat-index-nav__count">
          {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </span>
      </div>
      <ol className="feat-index-nav__list">
        {items.map((item, index) => {
          const isActive = item.slug === active;
          return (
            <li key={item.slug}>
              <a
                href={`#${item.slug}`}
                className={cn(
                  "feat-index-nav__link",
                  isActive ? "is-active" : "",
                )}
              >
                <span className="feat-index-nav__num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="feat-index-nav__name">{item.name}</span>
                <span
                  aria-hidden
                  className="feat-index-nav__dot"
                />
              </a>
            </li>
          );
        })}
      </ol>
      <div className="feat-index-nav__promo">
        <p className="feat-index-nav__promo-title">See it in the app</p>
        <p className="feat-index-nav__promo-text">
          Every feature here exists in the dashboard demo.
        </p>
        <Link
          href="/dashboard"
          className="feat-index-nav__promo-link"
        >
          Open the dashboard
        </Link>
      </div>
    </nav>
  );
}
