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
  lime: "res-accent--lime",
  sky: "res-accent--sky",
  violet: "res-accent--violet",
  sand: "res-accent--sand",
  mint: "res-accent--mint",
  clay: "res-accent--clay",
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
    <div className="res-library">
      <div className="res-toolbar">
        <div className="res-toolbar__search">
          <Search className="res-toolbar__search-icon" aria-hidden />
          <label htmlFor="resource-search" className="sr-only">
            Search the library
          </label>
          <input
            id="resource-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search guides, templates, webinars…"
            className="input res-toolbar__input"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="res-toolbar__clear"
            >
              <X className="res-toolbar__clear-icon" />
            </button>
          )}
        </div>
        <div className="res-toolbar__filters">
          <label htmlFor="resource-type" className="sr-only">
            Filter by type
          </label>
          <select
            id="resource-type"
            value={type}
            onChange={(event) => setType(event.target.value)}
            className="res-toolbar__select"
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
            className="res-toolbar__saved"
          >
            {savedOnly ? <BookmarkCheck className="res-toolbar__saved-icon" aria-hidden /> : <Bookmark className="res-toolbar__saved-icon" aria-hidden />}
            Saved
            <span className="res-toolbar__saved-count tabular">{saved.length}</span>
          </button>
        </div>
      </div>

      <div className="res-filters">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            aria-pressed={category === item}
            className="chip res-filters__chip"
          >
            {item}
          </button>
        ))}
        {isFiltered && (
          <button
            type="button"
            onClick={reset}
            className="res-filters__reset"
          >
            <X className="res-filters__reset-icon" aria-hidden />
            Reset
          </button>
        )}
        <span className="res-filters__count tabular">
          {filtered.length} {filtered.length === 1 ? "item" : "items"}
        </span>
      </div>

      {showFeatured && featured && (
        <article className="res-featured">
          <div className="res-featured__body">
            <div>
              <span className="res-featured__badge">
                <BookOpen className="res-featured__badge-icon" aria-hidden />
                Featured guide
              </span>
              <h2 className="res-featured__title">
                {featured.title}
              </h2>
              <p className="res-featured__desc">
                {featured.description}
              </p>
            </div>
            <div className="res-featured__meta">
              <span>{featured.category}</span>
              <span className="res-featured__dot" aria-hidden />
              <span>{featured.readTime}</span>
            </div>
          </div>
          <div className={`res-featured__visual ${accentCover[featured.accent]}`}>
            <div aria-hidden className="res-featured__dots" />
            <div className="res-featured__card">
              <div className="res-featured__card-head">
                <span className="res-featured__card-label">Opening balance</span>
                <span className="res-featured__card-pill">Dec</span>
              </div>
              <p className="res-featured__card-amount tabular">Rs 26,398,400.00</p>
              <div className="res-featured__rows">
                {[
                  ["Money in", "+Rs 3,514,000", true],
                  ["Money out", "−Rs 2,038,400", false],
                  ["Net", "+Rs 1,475,600", true],
                ].map(([label, value, positive]) => (
                  <div key={label as string} className="res-featured__row">
                    <span className="res-featured__row-label">{label}</span>
                    <span className={`res-featured__row-value ${positive ? "res-featured__row-value--positive" : ""}`}>{value}</span>
                  </div>
                ))}
              </div>
              <div className="res-featured__note">
                The mismatch between opening + in − out and closing is the most valuable number on the page.
              </div>
            </div>
          </div>
        </article>
      )}

      {filtered.length === 0 ? (
        <EmptyState
          className="res-library__empty"
          title="Nothing matches that yet"
          description="Try a broader term, or clear the filters to see the whole library."
          action={
            <button
              type="button"
              onClick={reset}
              className="res-library__empty-action"
            >
              Clear filters
            </button>
          }
        />
      ) : (
        <div className="res-grid">
          {filtered.map((resource) => {
            const Icon = typeIcons[resource.type];
            const isSaved = saved.includes(resource.slug);
            return (
              <article
                key={resource.slug}
                className="res-card"
              >
                <div className="res-card__top">
                  <span className={`res-card__icon ${accentCover[resource.accent]}`}>
                    <Icon className="res-card__icon-glyph" aria-hidden />
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleSaved(resource.slug)}
                    aria-pressed={isSaved}
                    aria-label={`${isSaved ? "Remove" : "Save"} ${resource.title}`}
                    className="res-card__save"
                  >
                    {isSaved ? <BookmarkCheck className="res-card__save-icon" /> : <Bookmark className="res-card__save-icon" />}
                  </button>
                </div>
                <div className="res-card__body">
                  <p className="res-card__meta">
                    {resource.type} · {resource.category}
                  </p>
                  <h3 className="res-card__title">
                    {resource.title}
                  </h3>
                  <p className="res-card__desc">
                    {resource.description}
                  </p>
                </div>
                <p className="res-card__foot">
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
