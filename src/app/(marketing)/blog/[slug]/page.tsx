import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { blogPosts, getPost } from "@/data/blog";
import { PostCover } from "@/components/marketing/blog/post-cover";
import { ReadingProgress } from "@/components/marketing/blog/reading-progress";
import { ShareRow } from "@/components/marketing/blog/share-row";
import { NewsletterForm } from "@/components/marketing/newsletter-form";
import { Avatar } from "@/components/ui/avatar";
import { formatDate } from "@/lib/utils";
import { site } from "@/lib/site";

type Params = { slug: string };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: [post.author.name],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const index = blogPosts.findIndex((item) => item.slug === post.slug);
  const related = blogPosts
    .filter((item) => item.slug !== post.slug)
    .sort((a, b) => (a.category === post.category ? -1 : b.category === post.category ? 1 : 0))
    .slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Person", name: post.author.name },
    publisher: { "@type": "Organization", name: "MONTRA", url: site.url },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <ReadingProgress />
      <article className="pb-16 pt-28 sm:pt-32 lg:pt-36">
        <div className="shell">
          <div className="mx-auto max-w-3xl">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-muted">
              <Link href="/blog" className="inline-flex items-center gap-1 transition-colors hover:text-ink">
                <ArrowLeft className="h-3 w-3" aria-hidden />
                The Ledger
              </Link>
              <span aria-hidden>/</span>
              <span className="text-ink">{post.category}</span>
            </nav>

            <header className="mt-8">
              <div className="flex flex-wrap items-center gap-2 text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-muted">
                <span className="rounded-pill bg-accent/15 px-2.5 py-1 text-accent-text">
                  {post.category}
                </span>
                <span>{post.readTime} min read</span>
                <span aria-hidden>·</span>
                <time dateTime={post.date}>{formatDate(post.date, "long")}</time>
              </div>
              <h1 className="mt-5 text-display-md md:text-display-lg">
                {post.title}
              </h1>
              <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-muted">
                {post.excerpt}
              </p>
              <div className="mt-6 flex items-center gap-3">
                <Avatar name={post.author.name} size="sm" tone="accent" />
                <div>
                  <p className="text-[0.8125rem] font-semibold">{post.author.name}</p>
                  <p className="text-[0.6875rem] text-muted">{post.author.role}</p>
                </div>
              </div>
            </header>
          </div>

          <div className="mx-auto mt-10 max-w-5xl">
            <PostCover post={post} index={index} large className="h-56 md:h-80" />
          </div>

          <div className="mx-auto mt-10 max-w-3xl">
            <div className="prose-montra">
              {post.blocks.map((block, blockIndex) => {
                if (block.type === "p") return <p key={blockIndex}>{block.text}</p>;
                if (block.type === "h2") return <h2 key={blockIndex}>{block.text}</h2>;
                if (block.type === "h3") return <h3 key={blockIndex}>{block.text}</h3>;
                if (block.type === "quote")
                  return <blockquote key={blockIndex}>{block.text}</blockquote>;
                return (
                  <ul key={blockIndex}>
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                );
              })}
            </div>

            <div className="mt-12">
              <ShareRow title={post.title} slug={post.slug} />
            </div>

            <div className="mt-8 flex items-start gap-4 rounded-lg border border-line bg-surface p-5">
              <Avatar name={post.author.name} size="lg" tone="accent" />
              <div>
                <p className="text-[0.625rem] uppercase tracking-[0.14em] text-muted">
                  Written by
                </p>
                <p className="mt-1 font-display text-base font-semibold tracking-tight">
                  {post.author.name}
                </p>
                <p className="text-xs text-muted">{post.author.role}</p>
                <p className="mt-2 max-w-md text-xs leading-relaxed text-muted">
                  Part of the MONTRA studio, writing about the parts of personal
                  finance that are usually left to a footnote.
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>

      <section className="border-t border-line pb-16 md:pb-24">
        <div className="shell">
          <div className="mx-auto max-w-5xl pt-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-display-sm">Keep reading.</h2>
              <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink">
                <span className="link-underline">All articles</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>
            <div className="mt-6 grid gap-3 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="group flex flex-col rounded-lg border border-line bg-surface p-2.5 transition-colors hover:border-ink/20"
                >
                  <PostCover post={item} index={blogPosts.findIndex((p) => p.slug === item.slug)} className="h-32" />
                  <div className="flex flex-1 flex-col px-1.5 pb-1.5 pt-3">
                    <p className="text-[0.5625rem] font-semibold uppercase tracking-[0.14em] text-muted">
                      {item.category} · {item.readTime} min
                    </p>
                    <h3 className="mt-1.5 font-display text-[0.8125rem] font-semibold leading-snug tracking-tight">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-xl border border-line bg-surface p-6 md:flex-row md:items-center md:p-8">
              <div>
                <h2 className="font-display text-lg font-semibold tracking-tight">
                  One considered note a month.
                </h2>
                <p className="mt-1 max-w-md text-sm text-muted">
                  New essays, product thinking and the occasional correction.
                  No noise, no growth hacks.
                </p>
              </div>
              <NewsletterForm className="md:max-w-xs" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
