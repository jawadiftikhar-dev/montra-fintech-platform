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
      <section className="relative overflow-hidden pb-12 pt-32 sm:pt-36 lg:pt-40">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="ledger-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black_20%,transparent_75%)]" />
          <div className="absolute -right-32 top-8 h-[26rem] w-[26rem] rounded-full bg-accent/[0.08] blur-[100px]" />
        </div>
        <div className="shell">
          <div className="flex items-center gap-3 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            Security & trust
          </div>
          <div className="mt-6 grid gap-10 md:grid-cols-12 md:items-end">
            <h1 className="text-display-lg md:col-span-8 md:text-display-xl">
              Your money is private.
              <span className="text-muted"> So is how we build.</span>
            </h1>
            <div className="md:col-span-4 md:pb-2">
              <p className="text-[0.9375rem] leading-relaxed text-muted">
                Security is a set of small, boring decisions made consistently.
                Here is what we decided, in language you can check.
              </p>
              <div className="mt-5 flex items-center gap-2 rounded-md border border-line bg-surface px-3 py-2.5 text-[0.6875rem]">
                <ShieldCheck className="h-4 w-4 text-accent-text" aria-hidden />
                <span className="font-medium">No known incidents</span>
                <span className="ml-auto text-muted">Concept status</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-14 md:pb-20">
        <div className="shell">
          <Stagger className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {trustPoints.map((point, index) => {
              const Icon = icons[point.icon as keyof typeof icons] ?? LockKeyhole;
              return (
                <StaggerItem key={point.title} className="bg-surface">
                  <div className="flex h-full flex-col p-6">
                    <div className="flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/15 text-accent-text">
                        <Icon className="h-4 w-4" aria-hidden />
                      </span>
                      <span className="text-[0.625rem] tabular text-muted">
                        0{index + 1}
                      </span>
                    </div>
                    <h2 className="mt-8 font-display text-[0.9375rem] font-semibold tracking-tight">
                      {point.title}
                    </h2>
                    <p className="mt-2 text-[0.8125rem] leading-relaxed text-muted">
                      {point.body}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell">
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <h2 className="text-display-md md:col-span-7">The path of a payment.</h2>
            <p className="text-sm leading-relaxed text-muted md:col-span-4 md:col-start-9">
              Four checkpoints between intent and money leaving. Each one can
              stop the transfer.
            </p>
          </div>

          <div className="mt-10 grid gap-0 md:mt-14 md:grid-cols-4 md:gap-6">
            {paymentPath.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.06}>
                <div className="relative border-t border-line pb-8 pt-6 md:pb-0">
                  <span className="absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full border-2 border-accent bg-accent" aria-hidden />
                  <div className="flex items-center justify-between">
                    <step.icon className="h-4 w-4 text-muted" aria-hidden />
                    <span className="text-[0.625rem] tabular text-muted">0{index + 1}</span>
                  </div>
                  <h3 className="mt-6 font-display text-base font-semibold tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-xs text-[0.8125rem] leading-relaxed text-muted">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-surface/40">
        <div className="shell grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="text-display-md md:sticky md:top-28">Built into the account.</h2>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Six controls that exist by default, not behind a settings maze.
            </p>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <div className="grid gap-x-8 gap-y-0 sm:grid-cols-2">
              {authFeatures.map((item) => (
                <div key={item.title} className="border-t border-line py-6">
                  <item.icon className="h-4 w-4 text-accent-text" aria-hidden />
                  <h3 className="mt-4 font-display text-[0.9375rem] font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-muted">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="relative overflow-hidden rounded-xl bg-inverse p-8 text-on-inverse md:p-12">
            <div aria-hidden className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-on-inverse/10" />
            <div aria-hidden className="pointer-events-none absolute -right-8 -top-12 h-48 w-48 rounded-full border border-accent/30" />
            <div className="relative grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="flex items-center gap-2 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-on-inverse/70">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                  Fraud prevention
                </p>
                <h2 className="mt-4 max-w-lg font-display text-2xl font-semibold leading-[1.1] tracking-[-0.03em] md:text-[2rem]">
                  The best fraud control is one that asks before it is sure.
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-on-inverse/75">
                  Anomalies pause the action and ask for a human check. We would
                  rather add ten seconds to an unusual transfer than explain a
                  missing one later.
                </p>
              </div>
              <div className="flex flex-col gap-2.5 lg:col-span-4 lg:col-start-9">
                <a
                  href="mailto:security@montra.finance"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-pill bg-accent px-5 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90"
                >
                  Report a vulnerability
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </a>
                <Link
                  href="/dashboard/settings"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-pill border border-on-inverse/25 px-5 text-sm font-medium transition-colors hover:bg-on-inverse/10"
                >
                  Review your security settings
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="text-display-md md:sticky md:top-28">Your data, your call.</h2>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              The short version of every policy that matters, with anchors you
              can actually link to.
            </p>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <div className="rounded-lg border border-line bg-surface p-6">
              <ul className="space-y-3">
                {[
                  "Export every account, transaction and note at any time.",
                  "Delete a workspace and it leaves active systems immediately.",
                  "Backups are purged within 30 days, then gone.",
                  "No advertising, no data resale, no third-party model training.",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5 text-sm text-ink/80">
                    <span className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                    {line}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
                <Link
                  href="/dashboard/settings"
                  className="inline-flex h-9 items-center gap-1.5 rounded-pill border border-line px-4 text-xs font-medium transition-colors hover:bg-raised"
                >
                  Manage data
                  <ArrowRight className="h-3 w-3" aria-hidden />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex h-9 items-center gap-1.5 rounded-pill px-4 text-xs font-medium text-muted transition-colors hover:text-ink"
                >
                  Ask a privacy question
                </Link>
              </div>
            </div>

            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {policies.map((policy) => (
                <section
                  key={policy.id}
                  id={policy.id}
                  className="scroll-mt-28 rounded-lg border border-line bg-surface p-5"
                >
                  <div className="flex items-center gap-2 text-muted">
                    <policy.icon className="h-3.5 w-3.5" aria-hidden />
                    <h3 className="font-display text-[0.8125rem] font-semibold text-ink">
                      {policy.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-muted">
                    {policy.body}
                  </p>
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-surface/40">
        <div className="shell grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="text-display-md md:sticky md:top-28">
              Security
              <br />
              questions.
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              If something is missing here, security@montra.finance reaches a
              person.
            </p>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <Accordion items={securityFaqs} defaultOpen="sec-1" />
          </div>
        </div>
      </section>
    </>
  );
}
