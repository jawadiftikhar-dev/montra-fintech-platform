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
      <article className="post-page">
        <div className="shell">
          <div className="post-wrap">
            <nav aria-label="Breadcrumb" className="post-crumbs">
              <Link href="/blog" className="post-crumbs__back">
                <ArrowLeft className="post-crumbs__icon" aria-hidden />
                The Ledger
              </Link>
              <span aria-hidden>/</span>
              <span className="post-crumbs__current">{post.category}</span>
            </nav>

            <header className="post-header">
              <div className="post-header__meta">
                <span className="post-header__category">
                  {post.category}
                </span>
                <span>{post.readTime} min read</span>
                <span aria-hidden>·</span>
                <time dateTime={post.date}>{formatDate(post.date, "long")}</time>
              </div>
              <h1 className="post-header__title">
                {post.title}
              </h1>
              <p className="post-header__excerpt">
                {post.excerpt}
              </p>
              <div className="post-header__author">
                <Avatar name={post.author.name} size="sm" tone="accent" />
                <div>
                  <p className="post-header__author-name">{post.author.name}</p>
                  <p className="post-header__author-role">{post.author.role}</p>
                </div>
              </div>
            </header>
          </div>

          <div className="post-cover-wrap">
            <PostCover post={post} index={index} large className="post-cover-wrap__media" />
          </div>

          <div className="post-main">
            <div className="post-body">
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

            <div className="post-share-wrap">
              <ShareRow title={post.title} slug={post.slug} />
            </div>

            <div className="post-author">
              <Avatar name={post.author.name} size="lg" tone="accent" />
              <div>
                <p className="post-author__label">
                  Written by
                </p>
                <p className="post-author__name">
                  {post.author.name}
                </p>
                <p className="post-author__role">{post.author.role}</p>
                <p className="post-author__bio">
                  Part of the MONTRA studio, writing about the parts of personal
                  finance that are usually left to a footnote.
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>

      <section className="post-more">
        <div className="shell">
          <div className="post-more__inner">
            <div className="post-more__head">
              <h2 className="post-more__title display-sm">Keep reading.</h2>
              <Link href="/blog" className="post-more__all">
                <span className="post-more__all-label">All articles</span>
                <ArrowUpRight className="post-more__all-icon" aria-hidden />
              </Link>
            </div>
            <div className="post-more__grid">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="post-more__card"
                >
                  <PostCover post={item} index={blogPosts.findIndex((p) => p.slug === item.slug)} className="post-more__cover" />
                  <div className="post-more__body">
                    <p className="post-more__meta">
                      {item.category} · {item.readTime} min
                    </p>
                    <h3 className="post-more__card-title">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>

            <div className="post-newsletter-panel">
              <div>
                <h2 className="post-newsletter-panel__title">
                  One considered note a month.
                </h2>
                <p className="post-newsletter-panel__desc">
                  New essays, product thinking and the occasional correction.
                  No noise, no growth hacks.
                </p>
              </div>
              <NewsletterForm className="post-newsletter" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
