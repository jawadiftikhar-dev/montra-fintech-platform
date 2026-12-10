import type { Metadata } from "next";
import { blogPosts, blogCategories } from "@/data/blog";
import { BlogIndex } from "@/components/marketing/blog/blog-index";

export const metadata: Metadata = {
  title: "The Ledger · Blog",
  description:
    "The MONTRA journal: considered writing on budgeting, business cashflow, subscriptions, security and the design of financial tools.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <section className="blog-page">
      <div aria-hidden className="blog-page__decor">
        <div className="blog-page__grid" />
      </div>
      <div className="shell">
        <div className="blog-masthead">
          <div className="blog-masthead__main">
            <p className="blog-masthead__kicker label">
              MONTRA Journal
            </p>
            <h1 className="blog-masthead__title">
              The Ledger<span className="blog-masthead__dot">.</span>
            </h1>
          </div>
          <div className="blog-masthead__meta">
            <span>Vol. 04 · December 2026</span>
            <span>Written by people who build the product</span>
          </div>
        </div>

        <div className="blog-page__index">
          <BlogIndex posts={blogPosts} categories={blogCategories} />
        </div>
      </div>
    </section>
  );
}
