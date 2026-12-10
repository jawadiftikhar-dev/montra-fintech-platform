"use client";

import { useMemo, useState } from "react";
import {
  Bookmark,
  BookmarkCheck,
  BookOpen,
  FileChartColumn,
  LayoutTemplate,
  Play,
  Search,
  X,
} from "lucide-react";
import type { Resource, ResourceType } from "@/data/resources";
import { EmptyState } from "@/components/ui/states";

const typeIcons: Record<ResourceType, typeof BookOpen> = {
  Guide: BookOpen,
  Template: LayoutTemplate,
  Webinar: Play,
  Report: FileChartColumn,
};

const accentCover: Record<Resource["accent"], string> = {
  lime: "from-chart1/25",
  sky: "from-chart3/25",
  violet: "from-chart5/25",
  sand: "from-chart4/25",
  mint: "from-chart2/25",
  clay: "from-chart6/25",
};

export function ResourceLibrary({
  resources,
  categories,
  types,
}: {
  resources: Resource[];
  categories: string[];
  types: string[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [type, setType] = useState("All");
  const [savedOnly, setSavedOnly] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return resources.filter((resource) => {
      const matchesQuery =
        !q ||
        resource.title.toLowerCase().includes(q) ||
        resource.description.toLowerCase().includes(q) ||
        resource.category.toLowerCase().includes(q);
      const matchesCategory = category === "All" || resource.category === category;
      const matchesType = type === "All" || resource.type === type;
      const matchesSaved = !savedOnly || saved.includes(resource.slug);
      return matchesQuery && matchesCategory && matchesType && matchesSaved;
    });
  }, [resources, query, category, type, savedOnly, saved]);

  const featured = resources.find((resource) => resource.featured);
  const showFeatured =
    featured && !query && category === "All" && type === "All" && !savedOnly;

  function toggleSaved(slug: string) {
    setSaved((list) =>
      list.includes(slug) ? list.filter((item) => item !== slug) : [...list, slug],
    );
  }

  function reset() {
    setQuery("");
    setCategory("All");
    setType("All");
    setSavedOnly(false);
  }

  const isFiltered = query || category !== "All" || type !== "All" || savedOnly;

  return (
    <div>
      <div className="flex flex-col gap-4 rounded-lg border border-line bg-surface p-4 md:flex-row md:items-center md:p-5">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
          <label htmlFor="resource-search" className="sr-only">
            Search the library
          </label>
          <input
            id="resource-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search guides, templates, webinars…"
            className="h-11 w-full rounded-md border border-line bg-bg/50 pl-10 pr-9 text-sm text-ink placeholder:text-muted transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted hover:bg-raised hover:text-ink"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="resource-type" className="sr-only">
            Filter by type
          </label>
          <select
            id="resource-type"
            value={type}
            onChange={(event) => setType(event.target.value)}
            className="h-11 rounded-md border border-line bg-bg/50 px-3.5 text-sm text-ink transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
          >
            {types.map((item) => (
              <option key={item} value={item}>
                {item === "All" ? "All types" : item}
              </option>
            ))}
          </select>
          <button
            type="button"
            aria-pressed={savedOnly}
            onClick={() => setSavedOnly((value) => !value)}
            className={`inline-flex h-11 items-center gap-1.5 rounded-pill border px-4 text-[0.8125rem] font-medium transition-colors ${
              savedOnly
                ? "border-accent bg-accent/10 text-ink"
                : "border-line text-muted hover:text-ink"
            }`}
          >
            {savedOnly ? <BookmarkCheck className="h-3.5 w-3.5" aria-hidden /> : <Bookmark className="h-3.5 w-3.5" aria-hidden />}
            Saved
            <span className="tabular text-[0.625rem] text-muted">{saved.length}</span>
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            aria-pressed={category === item}
            className={`rounded-pill border px-3 py-1.5 text-[0.75rem] font-medium transition-colors ${
              category === item
                ? "border-ink bg-ink text-bg"
                : "border-line text-muted hover:border-ink/30 hover:text-ink"
            }`}
          >
            {item}
          </button>
        ))}
        {isFiltered && (
          <button
            type="button"
            onClick={reset}
            className="ml-1 inline-flex items-center gap-1 rounded-pill px-2 py-1.5 text-[0.75rem] text-muted underline decoration-line underline-offset-4 hover:text-ink"
          >
            <X className="h-3 w-3" aria-hidden />
            Reset
          </button>
        )}
        <span className="ml-auto text-[0.6875rem] tabular text-muted">
          {filtered.length} {filtered.length === 1 ? "item" : "items"}
        </span>
      </div>

      {showFeatured && featured && (
        <article className="relative mt-6 overflow-hidden rounded-xl border border-line bg-surface">
          <div className="grid md:grid-cols-12">
            <div className="flex flex-col justify-between p-6 md:col-span-5 md:p-8">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-pill bg-accent/15 px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.1em] text-accent-text">
                  <BookOpen className="h-3 w-3" aria-hidden />
                  Featured guide
                </span>
                <h2 className="mt-5 max-w-xs font-display text-2xl font-semibold leading-[1.1] tracking-[-0.03em]">
                  {featured.title}
                </h2>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                  {featured.description}
                </p>
              </div>
              <div className="mt-8 flex items-center gap-3 text-[0.6875rem] text-muted">
                <span>{featured.category}</span>
                <span className="h-1 w-1 rounded-full bg-line" aria-hidden />
                <span>{featured.readTime}</span>
              </div>
            </div>
            <div className={`relative flex min-h-[16rem] items-center justify-center border-t border-line bg-gradient-to-br ${accentCover[featured.accent]} to-transparent p-8 md:col-span-7 md:border-l md:border-t-0`}>
              <div aria-hidden className="dot-grid absolute inset-0 opacity-40" />
              <div className="relative w-full max-w-sm rounded-lg border border-line bg-surface p-5 shadow-lift">
                <div className="flex items-center justify-between">
                  <span className="text-[0.5625rem] uppercase tracking-[0.14em] text-muted">Opening balance</span>
                  <span className="rounded-full bg-accent/15 px-1.5 py-0.5 text-[0.5rem] font-semibold text-accent-text">Dec</span>
                </div>
                <p className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.04em] tabular">$94,280.00</p>
                <div className="mt-4 space-y-2">
                  {[
                    ["Money in", "+$12,550", true],
                    ["Money out", "−$7,280", false],
                    ["Net", "+$5,270", true],
                  ].map(([label, value, positive]) => (
                    <div key={label as string} className="flex items-center justify-between border-b border-line/60 pb-2 text-[0.625rem] last:border-0 last:pb-0">
                      <span className="text-muted">{label}</span>
                      <span className={`font-semibold tabular ${positive ? "text-positive" : "text-ink"}`}>{value}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 rounded-sm bg-raised px-3 py-2 text-[0.5625rem] leading-relaxed text-muted">
                  The mismatch between opening + in − out and closing is the most valuable number on the page.
                </div>
              </div>
            </div>
          </div>
        </article>
      )}

      {filtered.length === 0 ? (
        <EmptyState
          className="mt-6"
          title="Nothing matches that yet"
          description="Try a broader term, or clear the filters to see the whole library."
          action={
            <button
              type="button"
              onClick={reset}
              className="rounded-pill border border-line px-4 py-2 text-xs font-medium transition-colors hover:bg-raised"
            >
              Clear filters
            </button>
          }
        />
      ) : (
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((resource) => {
            const Icon = typeIcons[resource.type];
            const isSaved = saved.includes(resource.slug);
            return (
              <article
                key={resource.slug}
                className="group flex flex-col rounded-lg border border-line bg-surface p-5 transition-colors hover:border-ink/20"
              >
                <div className="flex items-start justify-between">
                  <span className={`flex h-10 w-10 items-center justify-center rounded-md border border-line bg-gradient-to-br ${accentCover[resource.accent]} to-transparent text-ink`}>
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleSaved(resource.slug)}
                    aria-pressed={isSaved}
                    aria-label={`${isSaved ? "Remove" : "Save"} ${resource.title}`}
                    className={`rounded-full p-1.5 transition-colors ${
                      isSaved ? "text-accent-text" : "text-muted hover:bg-raised hover:text-ink"
                    }`}
                  >
                    {isSaved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                  </button>
                </div>
                <div className="mt-6 flex-1">
                  <p className="text-[0.5625rem] font-semibold uppercase tracking-[0.14em] text-muted">
                    {resource.type} · {resource.category}
                  </p>
                  <h3 className="mt-2 font-display text-[0.9375rem] font-semibold leading-snug tracking-tight">
                    {resource.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {resource.description}
                  </p>
                </div>
                <p className="mt-5 border-t border-line pt-3 text-[0.625rem] text-muted">
                  {resource.readTime}
                </p>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
