import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Cookie,
  Database,
  Eye,
  FileText,
  Fingerprint,
  KeyRound,
  LifeBuoy,
  LockKeyhole,
  Radar,
  Scale,
  ShieldCheck,
  Snowflake,
  Smartphone,
} from "lucide-react";
import { securityFaqs, trustPoints } from "@/data/site-content";
import { Accordion } from "@/components/ui/accordion";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Security",
  description:
    "How MONTRA approaches account security, fraud prevention, authentication and privacy: passkeys by default, least-privilege access, and no data resale.",
  alternates: { canonical: "/security" },
};

const icons = {
  lock: LockKeyhole,
  fingerprint: Fingerprint,
  eye: Eye,
  database: Database,
} as const;

const paymentPath = [
  {
    title: "Authenticate",
    body: "You prove it is you with a passkey or a password plus a second factor. Device and session are checked at the same time.",
    icon: KeyRound,
  },
  {
    title: "Authorise",
    body: "The exact amount, fee and destination are shown before anything moves. New recipients and large amounts need a second approval.",
    icon: BadgeCheck,
  },
  {
    title: "Monitor",
    body: "Velocity, merchant and device signals are checked in the background. Anomalies pause the action instead of guessing.",
    icon: Radar,
  },
  {
    title: "Recover",
    body: "If something goes wrong, one place to freeze cards, revoke sessions, and get a human on the line.",
    icon: LifeBuoy,
  },
];

const authFeatures = [
  { icon: KeyRound, title: "Passkeys first", body: "Phishing-resistant sign-in, with TOTP as a fallback. Never SMS-only." },
  { icon: Smartphone, title: "Named device sessions", body: "See every device, revoke any of them, isolated by default." },
  { icon: Fingerprint, title: "Step-up approval", body: "New recipients and high-value transfers ask for a second factor." },
  { icon: Snowflake, title: "Instant card freeze", body: "One tap, applied in seconds, reversible just as fast." },
  { icon: Eye, title: "Action log", body: "Every sensitive change is recorded and visible to you in Settings." },
  { icon: LockKeyhole, title: "Least-privilege staff", body: "Support cannot see full card numbers or move money on your behalf." },
];

const policies = [
  {
    id: "privacy",
    title: "Privacy",
    icon: Eye,
    body: "We collect what a financial workspace needs to function, not what an ad network would want. No advertising, no data resale, no model training on your activity.",
  },
  {
    id: "terms",
    title: "Terms",
    icon: Scale,
    body: "This site is a product concept. The banking, card and payment experiences are simulated. A production launch would operate through regulated partners with explicit disclosures.",
  },
  {
    id: "cookies",
    title: "Cookies",
    icon: Cookie,
    body: "Essential cookies only for session and theme. No tracking pixels, no third-party ad cookies, no consent theatre for things we do not set.",
  },
  {
    id: "licences",
    title: "Licences",
    icon: FileText,
    body: "Open-source fonts and icon sets are used under their respective licences (SIL OFL for typefaces, ISC for Lucide). Third-party notices ship with the code.",
  },
];

export default function SecurityPage() {
  return (
    <>
      <section className="sec-hero">
        <div aria-hidden className="sec-hero__decor">
          <div className="sec-hero__grid" />
          <div className="sec-hero__glow" />
        </div>
        <div className="shell">
          <div className="sec-hero__eyebrow">
            <span className="sec-hero__dot" aria-hidden />
            Security & trust
          </div>
          <div className="sec-hero__layout">
            <h1 className="sec-hero__title display-lg">
              Your money is private.
              <span className="sec-hero__title-muted"> So is how we build.</span>
            </h1>
            <div className="sec-hero__aside">
              <p className="sec-hero__desc">
                Security is a set of small, boring decisions made consistently.
                Here is what we decided, in language you can check.
              </p>
              <div className="sec-hero__status">
                <ShieldCheck className="sec-hero__status-icon" aria-hidden />
                <span className="sec-hero__status-text">No known incidents</span>
                <span className="sec-hero__status-meta">Concept status</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec-trust">
        <div className="shell">
          <Stagger className="sec-trust__grid">
            {trustPoints.map((point, index) => {
              const Icon = icons[point.icon as keyof typeof icons] ?? LockKeyhole;
              return (
                <StaggerItem key={point.title} className="sec-trust__cell">
                  <div className="sec-trust__card">
                    <div className="sec-trust__top">
                      <span className="sec-trust__icon">
                        <Icon className="sec-trust__icon-svg" aria-hidden />
                      </span>
                      <span className="sec-trust__index">
                        0{index + 1}
                      </span>
                    </div>
                    <h2 className="sec-trust__title">
                      {point.title}
                    </h2>
                    <p className="sec-trust__body">
                      {point.body}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <section className="section sec-path">
        <div className="shell">
          <div className="sec-path__intro">
            <h2 className="sec-path__title display-md">The path of a payment.</h2>
            <p className="sec-path__desc">
              Four checkpoints between intent and money leaving. Each one can
              stop the transfer.
            </p>
          </div>

          <div className="sec-path__grid">
            {paymentPath.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.06}>
                <div className="sec-path__step">
                  <span className="sec-path__marker" aria-hidden />
                  <div className="sec-path__top">
                    <step.icon className="sec-path__icon" aria-hidden />
                    <span className="sec-path__index">0{index + 1}</span>
                  </div>
                  <h3 className="sec-path__step-title">
                    {step.title}
                  </h3>
                  <p className="sec-path__body">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section sec-auth">
        <div className="shell sec-auth__layout">
          <div className="sec-auth__intro">
            <h2 className="sec-auth__title display-md">Built into the account.</h2>
            <p className="sec-auth__desc">
              Six controls that exist by default, not behind a settings maze.
            </p>
          </div>
          <div className="sec-auth__content">
            <div className="sec-auth__grid">
              {authFeatures.map((item) => (
                <div key={item.title} className="sec-auth__item">
                  <item.icon className="sec-auth__icon" aria-hidden />
                  <h3 className="sec-auth__item-title">
                    {item.title}
                  </h3>
                  <p className="sec-auth__item-body">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section sec-fraud">
        <div className="shell">
          <div className="sec-fraud__panel">
            <div aria-hidden className="sec-fraud__rings">
              <div className="sec-fraud__ring sec-fraud__ring--soft" />
              <div className="sec-fraud__ring sec-fraud__ring--accent" />
            </div>
            <div className="sec-fraud__layout">
              <div className="sec-fraud__copy">
                <p className="sec-fraud__eyebrow">
                  <span className="sec-fraud__dot" aria-hidden />
                  Fraud prevention
                </p>
                <h2 className="sec-fraud__title">
                  The best fraud control is one that asks before it is sure.
                </h2>
                <p className="sec-fraud__desc">
                  Anomalies pause the action and ask for a human check. We would
                  rather add ten seconds to an unusual transfer than explain a
                  missing one later.
                </p>
              </div>
              <div className="sec-fraud__actions">
                <a
                  href="mailto:security@montra.finance"
                  className="sec-fraud__btn sec-fraud__btn--solid"
                >
                  Report a vulnerability
                  <ArrowUpRight className="sec-fraud__btn-icon" aria-hidden />
                </a>
                <Link
                  href="/dashboard/settings"
                  className="sec-fraud__btn sec-fraud__btn--ghost"
                >
                  Review your security settings
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section sec-data">
        <div className="shell sec-data__layout">
          <div className="sec-data__intro">
            <h2 className="sec-data__title display-md">Your data, your call.</h2>
            <p className="sec-data__desc">
              The short version of every policy that matters, with anchors you
              can actually link to.
            </p>
          </div>
          <div className="sec-data__content">
            <div className="sec-data__panel">
              <ul className="sec-data__list">
                {[
                  "Export every account, transaction and note at any time.",
                  "Delete a workspace and it leaves active systems immediately.",
                  "Backups are purged within 30 days, then gone.",
                  "No advertising, no data resale, no third-party model training.",
                ].map((line) => (
                  <li key={line} className="sec-data__item">
                    <span className="sec-data__dot" aria-hidden />
                    {line}
                  </li>
                ))}
              </ul>
              <div className="sec-data__actions">
                <Link
                  href="/dashboard/settings"
                  className="sec-data__action"
                >
                  Manage data
                  <ArrowRight className="sec-data__action-icon" aria-hidden />
                </Link>
                <Link
                  href="/contact"
                  className="sec-data__action sec-data__action--ghost"
                >
                  Ask a privacy question
                </Link>
              </div>
            </div>

            <div className="sec-data__policies">
              {policies.map((policy) => (
                <section
                  key={policy.id}
                  id={policy.id}
                  className="sec-policy"
                >
                  <div className="sec-policy__head">
                    <policy.icon className="sec-policy__icon" aria-hidden />
                    <h3 className="sec-policy__title">
                      {policy.title}
                    </h3>
                  </div>
                  <p className="sec-policy__body">
                    {policy.body}
                  </p>
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section sec-faq">
        <div className="shell sec-faq__layout">
          <div className="sec-faq__intro">
            <h2 className="sec-faq__title display-md">
              Security
              <br />
              questions.
            </h2>
            <p className="sec-faq__desc">
              If something is missing here, security@montra.finance reaches a
              person.
            </p>
          </div>
          <div className="sec-faq__panel">
            <Accordion items={securityFaqs} defaultOpen="sec-1" />
          </div>
        </div>
      </section>
    </>
  );
}
