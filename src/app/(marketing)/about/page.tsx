import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { Avatar } from "@/components/ui/avatar";
import { buttonStyles } from "@/components/ui/button";
import { asset } from "@/lib/asset";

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
      <section className="about-hero">
        <div aria-hidden className="about-hero__backdrop">
          <div className="about-hero__grid" />
          <div className="about-hero__glow" />
        </div>
        <div className="shell">
          <div className="about-hero__eyebrow">
            <span className="about-hero__eyebrow-dot" aria-hidden />
            About MONTRA
          </div>
          <h1 className="about-hero__title display-lg">
            We&apos;re building the
            <span className="about-hero__title-muted"> calm layer </span>
            of money.
          </h1>
          <div className="about-hero__ledger-row">
            <p className="about-hero__lede">
              MONTRA is a digital banking workspace for people who are tired of
              maintaining tools instead of understanding their money. One
              place for accounts, cards, budgets, payments and the business
              next to your life.
            </p>
          </div>
          <dl className="about-hero__facts">
            {facts.map((fact) => (
              <div key={fact.label} className="about-hero__fact">
                <dt className="about-hero__fact-label">
                  {fact.label}
                </dt>
                <dd className="about-hero__fact-value">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          <Reveal className="about-hero__media-reveal">
            <figure className="about-hero__figure">
              <Image
                src={asset("/images/about-studio.webp")}
                alt="A quiet studio workspace with a desk, computer and daylight"
                width={1344}
                height={768}
                priority
                className="about-hero__image"
              />
              <figcaption className="about-hero__caption">
                <span>The studio, in a rare moment of tidiness.</span>
                <span className="tabular">San Francisco · 2026</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="section about-story">
        <div className="shell about-story__grid">
          <div className="about-story__aside">
            <h2 className="about-story__label">
              Our story
            </h2>
          </div>
          <div className="about-story__body">
            <Reveal>
              <p className="about-story__text about-story__text--lead">
                MONTRA began with a small, specific frustration: the money tools
                we used made us feel less informed than the bank statements
                they were supposed to replace. Every app had its own version of
                the balance. None of them agreed. The spreadsheets were more
                honest, which is a strange thing to admit.
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="about-story__text">
                So we started from the opposite end: what would a financial
                workspace look like if it respected your attention? Fewer
                charts, more answers. Pending activity included, not hidden. A
                clear line between personal and business money. And a design
                that feels like a considered publication rather than a casino.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="about-story__text">
                Today that idea is a full product concept: a marketing site, an
                interactive dashboard and a design system built around
                legibility. We are still the same six people arguing about the
                last ten percent of a flow. We just have a better notes file.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section about-mission">
        <div className="shell about-mission__grid">
          <Reveal className="about-mission__cell">
            <div className="about-mission__panel about-mission__panel--accent">
              <span className="about-mission__eyebrow">
                Mission
              </span>
              <p className="about-mission__statement">
                Make the state of your money obvious in under ten seconds.
              </p>
              <ArrowUpRight className="about-icon about-icon--lg about-mission__icon" aria-hidden />
            </div>
          </Reveal>
          <Reveal delay={0.08} className="about-mission__cell">
            <div className="about-mission__panel">
              <span className="about-mission__eyebrow">
                Vision
              </span>
              <p className="about-mission__statement">
                Financial software that feels like a good ledger, not a slot
                machine.
              </p>
              <ArrowUpRight className="about-icon about-icon--lg about-mission__icon" aria-hidden />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section about-values">
        <div className="shell">
          <div className="about-values__head">
            <h2 className="about-values__title display-md">What we optimise for.</h2>
            <p className="about-values__desc">
              Four values that actually settle arguments inside the studio.
            </p>
          </div>
          <Stagger className="about-values__grid">
            {values.map((value, index) => (
              <StaggerItem key={value.title}>
                <div className="about-values__item">
                  <span className="about-values__index tabular">
                    0{index + 1}
                  </span>
                  <div className="about-values__content">
                    <h3 className="about-values__name">
                      {value.title}
                    </h3>
                    <p className="about-values__body">
                      {value.body}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section about-team">
        <div className="shell">
          <div className="about-team__head">
            <h2 className="about-team__title display-md">Six people, one ledger.</h2>
            <p className="about-team__desc">
              Small by design. Every person here talks to the people using the
              product.
            </p>
          </div>
          <div className="about-team__grid">
            {team.map((person, index) => (
              <Reveal key={person.name} delay={(index % 3) * 0.05}>
                <article className="about-team__card">
                  <div className="about-team__card-top">
                    <Avatar name={person.name} size="lg" tone={index === 0 ? "accent" : "neutral"} />
                    <span className="about-team__index tabular">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="about-team__name">
                    {person.name}
                  </h3>
                  <p className="about-team__role">{person.role}</p>
                  <p className="about-team__note">
                    {person.note}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-milestones">
        <div className="shell about-milestones__grid">
          <div className="about-milestones__aside">
            <h2 className="about-milestones__title display-md">Milestones.</h2>
            <p className="about-milestones__desc">
              Not a hockey-stick story. A record of what we got less wrong
              each year.
            </p>
          </div>
          <div className="about-milestones__body">
            <ol className="about-milestones__list">
              {milestones.map((milestone, index) => (
                <li key={milestone.year} className="about-milestones__item">
                  <span
                    aria-hidden
                    className={
                      index === milestones.length - 1
                        ? "about-milestones__dot is-last"
                        : "about-milestones__dot"
                    }
                  />
                  <div className="about-milestones__row">
                    <span className="about-milestones__year tabular">
                      {milestone.year}
                    </span>
                    <h3 className="about-milestones__name">
                      {milestone.title}
                    </h3>
                  </div>
                  <p className="about-milestones__text">
                    {milestone.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="shell">
          <div className="about-cta__panel">
            <div className="about-cta__copy">
              <h2 className="about-cta__title">
                Want the longer version?
              </h2>
              <p className="about-cta__desc">
                Read the product thinking, or come ask us directly.
              </p>
            </div>
            <div className="about-cta__actions">
              <Link
                href="/blog"
                className={buttonStyles({ variant: "outline", size: "md" })}
              >
                Read the blog
                <ArrowRight className="about-icon about-icon--sm" aria-hidden />
              </Link>
              <Link
                href="/contact"
                className={buttonStyles({ variant: "accent", size: "md" })}
              >
                Talk to us
                <ArrowUpRight className="about-icon about-icon--sm" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
