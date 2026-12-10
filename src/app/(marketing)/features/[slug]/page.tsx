import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { features, getFeature } from "@/data/features";
import { FeatureIcon } from "@/components/marketing/feature-icon";
import { FeatureDemo } from "@/components/marketing/feature-demo";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { buttonStyles } from "@/components/ui/button";

type Params = { slug: string };

export function generateStaticParams() {
  return features.map((feature) => ({ slug: feature.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const feature = getFeature(slug);
  if (!feature) return { title: "Feature not found" };
  return {
    title: feature.name,
    description: feature.short,
    alternates: { canonical: `/features/${feature.slug}` },
    openGraph: {
      title: `${feature.name} · MONTRA`,
      description: feature.short,
    },
  };
}

export default async function FeatureDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const feature = getFeature(slug);
  if (!feature) notFound();

  const related = features
    .filter((item) => item.slug !== feature.slug)
    .sort((a, b) =>
      a.category === feature.category ? -1 : b.category === feature.category ? 1 : 0,
    )
    .slice(0, 3);

  return (
    <>
      <section className="feat-detail-hero">
        <div aria-hidden className="feat-detail-hero__decor">
          <div className="feat-detail-hero__grid" />
          <div className="feat-detail-hero__glow" />
        </div>
        <div className="shell">
          <nav aria-label="Breadcrumb" className="feat-breadcrumb">
            <Link href="/features" className="feat-breadcrumb__link">
              <ArrowLeft className="feat-breadcrumb__icon" aria-hidden />
              Features
            </Link>
            <span aria-hidden>/</span>
            <span className="feat-breadcrumb__current">{feature.name}</span>
          </nav>

          <div className="feat-detail-hero__layout">
            <div className="feat-detail-hero__copy">
              <Reveal>
                <div className="feat-detail-hero__meta">
                  <span className="feat-detail-hero__icon">
                    <FeatureIcon name={feature.icon} className="feat-detail-hero__icon-svg" />
                  </span>
                  <span className="feat-detail-hero__kicker">
                    {feature.category} · MONTRA product
                  </span>
                </div>
                <h1 className="feat-detail-hero__title display-lg">{feature.name}</h1>
                <p className="feat-detail-hero__tagline">
                  {feature.tagline}
                </p>
                <p className="feat-detail-hero__desc">
                  {feature.description}
                </p>
                <div className="feat-detail-hero__actions">
                  <Link href="/signup" className={buttonStyles({ variant: "accent", size: "lg" })}>
                    Open an account
                    <ArrowUpRight className="feat-detail-hero__btn-icon" aria-hidden />
                  </Link>
                  <Link href="/dashboard" className={buttonStyles({ variant: "outline", size: "lg" })}>
                    See it in the dashboard
                    <ArrowRight className="feat-detail-hero__btn-icon" aria-hidden />
                  </Link>
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.1} className="feat-detail-hero__visual">
              <div className="feat-demo-wrap">
                <div aria-hidden className="feat-demo-wrap__dots" />
                <FeatureDemo variant={feature.demo} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section feat-benefits">
        <div className="shell">
          <div className="feat-benefits__intro">
            <h2 className="feat-benefits__title display-md">Why it earns its place.</h2>
            <p className="feat-benefits__aside">
              Three outcomes, in plain language. No feature list dressed up as a
              philosophy.
            </p>
          </div>
          <Stagger className="feat-benefits__grid">
            {feature.benefits.map((benefit, index) => (
              <StaggerItem key={benefit.title}>
                <div className="feat-benefit">
                  <span className="feat-benefit__num">
                    0{index + 1}
                  </span>
                  <h3 className="feat-benefit__title">
                    {benefit.title}
                  </h3>
                  <p className="feat-benefit__body">
                    {benefit.body}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section feat-steps">
        <div className="shell feat-steps__layout">
          <div className="feat-steps__intro">
            <h2 className="feat-steps__title display-sm">How it works.</h2>
            <p className="feat-steps__note">
              Three steps, then out of your way.
            </p>
          </div>
          <ol className="feat-steps__list">
            {feature.steps.map((step, index) => (
              <li key={step.title} className="feat-step">
                {index < feature.steps.length - 1 && (
                  <span aria-hidden className="feat-step__rail" />
                )}
                <span className="feat-step__num">
                  {index + 1}
                </span>
                <div className="feat-step__body">
                  <h3 className="feat-step__title">
                    {step.title}
                  </h3>
                  <p className="feat-step__text">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section feat-included">
        <div className="shell">
          <div className="feat-included__panel">
            <div aria-hidden className="feat-included__ring feat-included__ring--lg" />
            <div aria-hidden className="feat-included__ring feat-included__ring--sm" />
            <div className="feat-included__inner">
              <span className="feat-included__icon">
                <Check className="feat-included__check" aria-hidden />
              </span>
              <h2 className="feat-included__title">
                {feature.tagline}
              </h2>
              <p className="feat-included__desc">
                Included on every plan where it makes sense, with the limits
                written down instead of discovered later.
              </p>
              <div className="feat-included__actions">
                <Link href="/pricing" className={buttonStyles({ variant: "primary", size: "md" })}>
                  Compare plans
                  <ArrowRight className="feat-included__btn-icon" aria-hidden />
                </Link>
                <Link href="/contact" className={buttonStyles({ variant: "ghost", size: "md" })}>
                  Ask a question
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section feat-related">
        <div className="shell">
          <div className="feat-related__head">
            <h2 className="feat-related__title display-sm">Related.</h2>
            <Link href="/features" className="feat-related__all">
              <span className="feat-related__all-label">All features</span>
              <ArrowRight className="feat-related__all-icon" aria-hidden />
            </Link>
          </div>
          <div className="feat-related__grid">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/features/${item.slug}`}
                className="feat-related-card"
              >
                <div className="feat-related-card__top">
                  <span className="feat-related-card__icon">
                    <FeatureIcon name={item.icon} className="feat-related-card__icon-svg" />
                  </span>
                  <ArrowUpRight className="feat-related-card__arrow" aria-hidden />
                </div>
                <h3 className="feat-related-card__title">
                  {item.name}
                </h3>
                <p className="feat-related-card__desc">{item.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
