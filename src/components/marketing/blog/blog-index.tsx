"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import type { BlogPost } from "@/data/blog";
import { PostCover } from "./post-cover";
import { EmptyState } from "@/components/ui/states";
import { formatDate } from "@/lib/utils";

export function BlogIndex({
  posts,
  categories,
}: {
  posts: BlogPost[];
  categories: string[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.author.name.toLowerCase().includes(q);
      const matchesCategory = category === "All" || post.category === category;
      return matchesQuery && matchesCategory;
    });
  }, [posts, query, category]);

  const isFiltered = Boolean(query) || category !== "All";
  const featured = filtered.find((post) => post.featured) ?? filtered[0];
  const rest = filtered.filter((post) => post.slug !== featured?.slug);

  function reset() {
    setQuery("");
    setCategory("All");
  }

  return (
    <div>
      <div className="flex flex-col gap-4 border-y border-line py-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className={`rounded-pill px-3 py-1.5 text-[0.75rem] font-medium transition-colors ${
                category === item
                  ? "bg-ink text-bg"
                  : "text-muted hover:bg-raised hover:text-ink"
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
        </div>
        <div className="relative w-full md:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" aria-hidden />
          <label htmlFor="blog-search" className="sr-only">
            Search the journal
          </label>
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search the journal"
            className="h-9 w-full rounded-pill border border-line bg-surface pl-9 pr-8 text-[0.8125rem] text-ink placeholder:text-muted transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted hover:text-ink"
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          className="mt-8"
          title="No articles match that"
          description="Try a different term or clear the topic filter."
          action={
            <button
              type="button"
              onClick={reset}
              className="rounded-pill border border-line px-4 py-2 text-xs font-medium hover:bg-raised"
            >
              Clear filters
            </button>
          }
        />
      ) : (
        <>
          {featured && (
            <Link
              href={`/blog/${featured.slug}`}
              className="group mt-6 grid gap-6 overflow-hidden rounded-xl border border-line bg-surface p-3 transition-colors hover:border-ink/20 md:grid-cols-12 md:p-4"
            >
              <PostCover
                post={featured}
                index={posts.findIndex((post) => post.slug === featured.slug)}
                large
                className="min-h-[15rem] md:col-span-7 md:min-h-[19rem]"
              />
              <div className="flex flex-col justify-between px-2 pb-3 md:col-span-5 md:py-4 md:pr-4">
                <div>
                  <p className="text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-muted">
                    {isFiltered ? "Top match" : "Featured"}
                  </p>
                  <h2 className="mt-4 font-display text-2xl font-semibold leading-[1.12] tracking-[-0.03em] md:text-[1.75rem]">
                    {featured.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {featured.excerpt}
                  </p>
                </div>
                <div className="mt-8 flex items-center justify-between border-t border-line pt-4">
                  <div className="text-[0.6875rem] text-muted">
                    <span className="font-medium text-ink">{featured.author.name}</span>
                    <span className="mx-1.5">·</span>
                    {formatDate(featured.date)}
                  </div>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-bg">
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </span>
                </div>
              </div>
            </Link>
          )}

          <div className="mt-3 grid gap-3 md:grid-cols-2">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex gap-4 rounded-lg border border-line bg-surface p-3 transition-colors hover:border-ink/20 md:flex-col md:gap-0"
              >
                <PostCover
                  post={post}
                  index={posts.findIndex((item) => item.slug === post.slug)}
                  className="h-28 w-28 shrink-0 md:h-40 md:w-full"
                />
                <div className="flex min-w-0 flex-1 flex-col justify-between py-1 md:px-2 md:pb-2 md:pt-5">
                  <div>
                    <p className="text-[0.5625rem] font-semibold uppercase tracking-[0.14em] text-muted">
                      {post.category} · {post.readTime} min
                    </p>
                    <h3 className="mt-2 font-display text-base font-semibold leading-snug tracking-[-0.02em]">
                      {post.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">
                      {post.excerpt}
                    </p>
                  </div>
                  <p className="mt-4 text-[0.625rem] text-muted">
                    {post.author.name} · {formatDate(post.date)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
