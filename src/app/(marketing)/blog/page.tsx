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
    <section className="relative overflow-hidden pb-16 pt-32 sm:pt-36 lg:pt-40 md:pb-24">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="ledger-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,black_20%,transparent_75%)]" />
      </div>
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-muted">
              MONTRA Journal
            </p>
            <h1 className="mt-3 font-display text-[clamp(3rem,7vw,4.75rem)] font-extrabold leading-none tracking-[-0.055em]">
              The Ledger<span className="text-accent">.</span>
            </h1>
          </div>
          <div className="flex flex-col items-start gap-1 text-[0.6875rem] text-muted sm:items-end">
            <span>Vol. 04 · December 2026</span>
            <span>Written by people who build the product</span>
          </div>
        </div>

        <div className="mt-10">
          <BlogIndex posts={blogPosts} categories={blogCategories} />
        </div>
      </div>
    </section>
  );
}
