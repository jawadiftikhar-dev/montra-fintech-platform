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
      <section className="relative overflow-hidden pb-12 pt-28 sm:pt-32 lg:pt-36">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="ledger-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black_20%,transparent_75%)]" />
          <div className="absolute -right-32 top-0 h-[24rem] w-[24rem] rounded-full bg-accent/[0.07] blur-[100px]" />
        </div>
        <div className="shell">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-muted">
            <Link href="/features" className="inline-flex items-center gap-1 transition-colors hover:text-ink">
              <ArrowLeft className="h-3 w-3" aria-hidden />
              Features
            </Link>
            <span aria-hidden>/</span>
            <span className="text-ink">{feature.name}</span>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <Reveal>
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface">
                    <FeatureIcon name={feature.icon} className="h-[1.125rem] w-[1.125rem]" />
                  </span>
                  <span className="text-[0.625rem] font-medium uppercase tracking-[0.14em] text-muted">
                    {feature.category} · MONTRA product
                  </span>
                </div>
                <h1 className="mt-6 text-display-lg">{feature.name}</h1>
                <p className="mt-3 font-display text-lg font-medium text-accent-text">
                  {feature.tagline}
                </p>
                <p className="mt-5 max-w-lg text-[0.9375rem] leading-relaxed text-muted">
                  {feature.description}
                </p>
                <div className="mt-8 flex flex-wrap gap-2.5">
                  <Link href="/signup" className={buttonStyles({ variant: "accent", size: "lg" })}>
                    Open an account
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </Link>
                  <Link href="/dashboard" className={buttonStyles({ variant: "outline", size: "lg" })}>
                    See it in the dashboard
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
              <div className="relative">
                <div aria-hidden className="dot-grid absolute -inset-5 -z-10 rounded-xl opacity-50" />
                <FeatureDemo variant={feature.demo} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell">
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <h2 className="text-display-md md:col-span-7">Why it earns its place.</h2>
            <p className="text-sm leading-relaxed text-muted md:col-span-4 md:col-start-9">
              Three outcomes, in plain language. No feature list dressed up as a
              philosophy.
            </p>
          </div>
          <Stagger className="mt-10 grid gap-x-8 gap-y-0 md:mt-14 md:grid-cols-3">
            {feature.benefits.map((benefit, index) => (
              <StaggerItem key={benefit.title}>
                <div className="h-full border-t border-line py-7">
                  <span className="font-display text-xs font-semibold tabular text-muted">
                    0{index + 1}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold tracking-tight">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
                    {benefit.body}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section border-t border-line bg-surface/40">
        <div className="shell grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="text-display-sm md:sticky md:top-28">How it works.</h2>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              Three steps, then out of your way.
            </p>
          </div>
          <ol className="md:col-span-7 md:col-start-6">
            {feature.steps.map((step, index) => (
              <li key={step.title} className="relative flex gap-5 pb-9 last:pb-0">
                {index < feature.steps.length - 1 && (
                  <span aria-hidden className="absolute left-[1.05rem] top-10 h-[calc(100%-2rem)] w-px bg-line" />
                )}
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-bg font-display text-xs font-semibold text-ink">
                  {index + 1}
                </span>
                <div className="pt-1.5">
                  <h3 className="font-display text-base font-semibold tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell">
          <div className="relative overflow-hidden rounded-xl border border-line bg-surface p-8 md:p-12">
            <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border border-accent/20" />
            <div aria-hidden className="pointer-events-none absolute -right-6 -top-6 h-44 w-44 rounded-full border border-accent/20" />
            <div className="relative max-w-2xl">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-accent-ink">
                <Check className="h-4 w-4" aria-hidden />
              </span>
              <h2 className="mt-6 font-display text-2xl font-semibold leading-[1.15] tracking-[-0.03em] md:text-[2rem]">
                {feature.tagline}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                Included on every plan where it makes sense, with the limits
                written down instead of discovered later.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <Link href="/pricing" className={buttonStyles({ variant: "primary", size: "md" })}>
                  Compare plans
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
                <Link href="/contact" className={buttonStyles({ variant: "ghost", size: "md" })}>
                  Ask a question
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-line pb-20">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-display-sm">Related.</h2>
            <Link href="/features" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink">
              <span className="link-underline">All features</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
          <div className="mt-8 grid gap-3 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/features/${item.slug}`}
                className="group flex flex-col rounded-lg border border-line bg-surface p-5 transition-colors hover:border-ink/20"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink">
                    <FeatureIcon name={item.icon} className="h-3.5 w-3.5" />
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" aria-hidden />
                </div>
                <h3 className="mt-8 font-display text-[0.9375rem] font-semibold tracking-tight">
                  {item.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">{item.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
