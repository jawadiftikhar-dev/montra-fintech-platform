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
    <div className="blog-index">
      <div className="blog-index__bar">
        <div className="blog-index__cats">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className="blog-index__cat"
            >
              {item}
            </button>
          ))}
          {isFiltered && (
            <button
              type="button"
              onClick={reset}
              className="blog-index__reset"
            >
              <X className="blog-index__reset-icon" aria-hidden />
              Reset
            </button>
          )}
        </div>
        <div className="blog-index__search">
          <Search className="blog-index__search-icon" aria-hidden />
          <label htmlFor="blog-search" className="sr-only">
            Search the journal
          </label>
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search the journal"
            className="blog-index__input"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="blog-index__clear"
            >
              <X className="blog-index__clear-icon" />
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          className="blog-index__empty"
          title="No articles match that"
          description="Try a different term or clear the topic filter."
          action={
            <button
              type="button"
              onClick={reset}
              className="blog-index__empty-action"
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
              className="blog-featured"
            >
              <PostCover
                post={featured}
                index={posts.findIndex((post) => post.slug === featured.slug)}
                large
                className="blog-featured__cover"
              />
              <div className="blog-featured__body">
                <div>
                  <p className="blog-featured__kicker">
                    {isFiltered ? "Top match" : "Featured"}
                  </p>
                  <h2 className="blog-featured__title">
                    {featured.title}
                  </h2>
                  <p className="blog-featured__excerpt">
                    {featured.excerpt}
                  </p>
                </div>
                <div className="blog-featured__foot">
                  <div className="blog-featured__byline">
                    <span className="blog-featured__name">{featured.author.name}</span>
                    <span className="blog-featured__sep">·</span>
                    {formatDate(featured.date)}
                  </div>
                  <span className="blog-featured__arrow">
                    <ArrowUpRight className="blog-featured__arrow-icon" aria-hidden />
                  </span>
                </div>
              </div>
            </Link>
          )}

          <div className="blog-grid">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="blog-card"
              >
                <PostCover
                  post={post}
                  index={posts.findIndex((item) => item.slug === post.slug)}
                  className="blog-card__cover"
                />
                <div className="blog-card__body">
                  <div>
                    <p className="blog-card__meta">
                      {post.category} · {post.readTime} min
                    </p>
                    <h3 className="blog-card__title">
                      {post.title}
                    </h3>
                    <p className="blog-card__excerpt">
                      {post.excerpt}
                    </p>
                  </div>
                  <p className="blog-card__foot">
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
