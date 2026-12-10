import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { Avatar } from "@/components/ui/avatar";
import { buttonStyles } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
  description:
    "MONTRA is building the calm layer of money: a digital banking workspace for people and teams who want fewer dashboards and clearer answers.",
  alternates: { canonical: "/about" },
};

const facts = [
  { label: "Founded", value: "2019" },
  { label: "Home", value: "San Francisco" },
  { label: "Focus", value: "Personal + business" },
  { label: "Principle", value: "Legible over clever" },
];

const values = [
  {
    title: "Legible over clever",
    body: "If a number needs a tooltip to make sense, it is not finished. We choose the plain reading over the impressive one.",
  },
  {
    title: "Quiet by default",
    body: "No streaks, no confetti, no red badges engineered to make you anxious. A financial tool should lower your heart rate.",
  },
  {
    title: "The number must be true",
    body: "Pending charges count. Stale data is labelled. We would rather show nothing than show a confident lie.",
  },
  {
    title: "Respect the exit",
    body: "Export everything, delete everything, leave whenever. Trust is easier to keep when leaving is easy.",
  },
];

const team = [
  { name: "Elena Marsh", role: "Co-founder & CEO", note: "Former treasury operator. Believes a balance is a promise." },
  { name: "Tomas Reyes", role: "Co-founder & CTO", note: "Built payment rails before deciding they were too opaque." },
  { name: "Sofia Lindqvist", role: "Head of Financial Insight", note: "Economist. Turns statements into sentences people use." },
  { name: "Daniel Okafor", role: "Product Lead", note: "Obsessed with the last 10% of every flow." },
  { name: "Anika Shah", role: "Design Director", note: "Editorial instincts applied to financial software." },
  { name: "Jules Moreau", role: "Security Lead", note: "Least privilege, plainly explained." },
];

const milestones = [
  { year: "2019", title: "Two spreadsheets and an argument", body: "Why do money apps feel like punishment? We started sketching a calmer alternative in a shared notes file." },
  { year: "2021", title: "The first real workspace", body: "A private beta with 40 people juggling freelancing, family money and a small studio. Every feature came from a conversation." },
  { year: "2023", title: "Business joins personal", body: "Team accounts, corporate cards and approval flows shipped without splitting the product into two apps." },
  { year: "2025", title: "Analytics, rebuilt", body: "We deleted most of our charts and rebuilt around three questions: where, is this normal, what next." },
  { year: "2026", title: "The experience you're using", body: "This site is a complete product concept: the design system, dashboard and content you are exploring now." },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-10 pt-32 sm:pt-36 lg:pt-40">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="ledger-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_70%_60%_at_40%_0%,black_20%,transparent_75%)]" />
          <div className="absolute -right-32 top-10 h-[26rem] w-[26rem] rounded-full bg-accent/[0.08] blur-[100px]" />
        </div>
        <div className="shell">
          <div className="flex items-center gap-3 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            About MONTRA
          </div>
          <h1 className="mt-6 max-w-4xl text-display-lg sm:text-display-xl">
            We&apos;re building the
            <span className="text-muted"> calm layer </span>
            of money.
          </h1>
          <div className="mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-12">
            <p className="md:col-span-5 md:col-start-8 text-[0.9375rem] leading-relaxed text-muted">
              MONTRA is a digital banking workspace for people who are tired of
              maintaining tools instead of understanding their money. One
              place for accounts, cards, budgets, payments and the business
              next to your life.
            </p>
          </div>
          <dl className="mt-12 grid grid-cols-2 border-y border-line md:grid-cols-4 md:divide-x md:divide-line">
            {facts.map((fact, index) => (
              <div
                key={fact.label}
                className={`py-5 md:px-6 ${index === 0 ? "md:pl-0" : ""} ${index > 1 ? "border-t border-line md:border-t-0" : ""} ${index % 2 === 1 ? "pl-5 md:pl-6" : ""}`}
              >
                <dt className="text-[0.625rem] font-medium uppercase tracking-[0.14em] text-muted">
                  {fact.label}
                </dt>
                <dd className="mt-1.5 font-display text-[0.9375rem] font-semibold tracking-tight">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          <Reveal className="mt-10">
            <figure className="overflow-hidden rounded-xl border border-line bg-surface">
              <Image
                src="/images/about-studio.jpg"
                alt="A quiet studio workspace with a desk, computer and daylight"
                width={960}
                height={640}
                priority
                className="h-[18rem] w-full object-cover md:h-[26rem]"
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-4 py-2.5 text-[0.625rem] text-muted">
                <span>The studio, in a rare moment of tidiness.</span>
                <span className="tabular">San Francisco · 2026</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="shell grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-muted">
              Our story
            </h2>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <Reveal>
              <p className="text-[1.0625rem] leading-[1.8] text-ink/85 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-[3.5rem] first-letter:font-semibold first-letter:leading-[0.8] first-letter:tracking-[-0.04em] first-letter:text-ink">
                MONTRA began with a small, specific frustration: the money tools
                we used made us feel less informed than the bank statements
                they were supposed to replace. Every app had its own version of
                the balance. None of them agreed. The spreadsheets were more
                honest, which is a strange thing to admit.
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="mt-6 text-[1.0625rem] leading-[1.8] text-ink/85">
                So we started from the opposite end: what would a financial
                workspace look like if it respected your attention? Fewer
                charts, more answers. Pending activity included, not hidden. A
                clear line between personal and business money. And a design
                that feels like a considered publication rather than a casino.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-[1.0625rem] leading-[1.8] text-ink/85">
                Today that idea is a full product concept: a marketing site, an
                interactive dashboard and a design system built around
                legibility. We are still the same six people arguing about the
                last ten percent of a flow. We just have a better notes file.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="shell grid gap-3 md:grid-cols-2">
          <Reveal className="h-full">
            <div className="flex h-full flex-col justify-between rounded-xl bg-accent p-8 text-accent-ink md:p-10">
              <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-accent-ink/80">
                Mission
              </span>
              <p className="mt-16 max-w-sm font-display text-2xl font-semibold leading-[1.15] tracking-[-0.03em] md:text-[1.9rem]">
                Make the state of your money obvious in under ten seconds.
              </p>
              <ArrowUpRight className="mt-8 h-6 w-6 text-accent-ink/80" aria-hidden />
            </div>
          </Reveal>
          <Reveal delay={0.08} className="h-full">
            <div className="flex h-full flex-col justify-between rounded-xl border border-line bg-surface p-8 md:p-10">
              <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-muted">
                Vision
              </span>
              <p className="mt-16 max-w-sm font-display text-2xl font-semibold leading-[1.15] tracking-[-0.03em] md:text-[1.9rem]">
                Financial software that feels like a good ledger, not a slot
                machine.
              </p>
              <ArrowUpRight className="mt-8 h-6 w-6 text-muted" aria-hidden />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell">
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <h2 className="text-display-md md:col-span-7">What we optimise for.</h2>
            <p className="md:col-span-4 md:col-start-9 text-sm leading-relaxed text-muted">
              Four values that actually settle arguments inside the studio.
            </p>
          </div>
          <Stagger className="mt-10 grid gap-x-8 gap-y-0 md:mt-14 md:grid-cols-2">
            {values.map((value, index) => (
              <StaggerItem key={value.title}>
                <div className="flex gap-5 border-t border-line py-7">
                  <span className="font-display text-xs font-semibold tabular text-muted">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold tracking-tight">
                      {value.title}
                    </h3>
                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
                      {value.body}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section border-t border-line bg-surface/40">
        <div className="shell">
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <h2 className="text-display-md md:col-span-7">Six people, one ledger.</h2>
            <p className="md:col-span-4 md:col-start-9 text-sm leading-relaxed text-muted">
              Small by design. Every person here talks to the people using the
              product.
            </p>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((person, index) => (
              <Reveal key={person.name} delay={(index % 3) * 0.05}>
                <article className="group flex h-full flex-col rounded-lg border border-line bg-surface p-5 transition-colors hover:border-ink/20">
                  <div className="flex items-start justify-between">
                    <Avatar name={person.name} size="lg" tone={index === 0 ? "accent" : "neutral"} />
                    <span className="text-[0.625rem] tabular text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-[0.9375rem] font-semibold tracking-tight">
                    {person.name}
                  </h3>
                  <p className="text-xs text-muted">{person.role}</p>
                  <p className="mt-3 text-[0.8125rem] leading-relaxed text-muted">
                    {person.note}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="text-display-md md:sticky md:top-28">Milestones.</h2>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Not a hockey-stick story. A record of what we got less wrong
              each year.
            </p>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <ol className="border-l border-line">
              {milestones.map((milestone, index) => (
                <li key={milestone.year} className="relative pb-10 pl-7 last:pb-0">
                  <span
                    aria-hidden
                    className={`absolute -left-[5px] top-1.5 h-[9px] w-[9px] rounded-full border-2 ${
                      index === milestones.length - 1
                        ? "border-accent bg-accent"
                        : "border-line bg-bg"
                    }`}
                  />
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-sm font-semibold tabular text-accent-text">
                      {milestone.year}
                    </span>
                    <h3 className="font-display text-lg font-semibold tracking-tight">
                      {milestone.title}
                    </h3>
                  </div>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                    {milestone.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="shell">
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-line bg-surface p-8 md:flex-row md:items-center md:p-10">
            <div>
              <h2 className="font-display text-xl font-semibold tracking-tight md:text-2xl">
                Want the longer version?
              </h2>
              <p className="mt-1.5 text-sm text-muted">
                Read the product thinking, or come ask us directly.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/blog"
                className={buttonStyles({ variant: "outline", size: "md" })}
              >
                Read the blog
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
              <Link
                href="/contact"
                className={buttonStyles({ variant: "accent", size: "md" })}
              >
                Talk to us
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
