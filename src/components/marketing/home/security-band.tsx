import Link from "next/link";
import {
  ArrowRight,
  Database,
  Eye,
  Fingerprint,
  LockKeyhole,
} from "lucide-react";
import { trustPoints } from "@/data/site-content";

const icons = {
  lock: LockKeyhole,
  fingerprint: Fingerprint,
  eye: Eye,
  database: Database,
} as const;

export function SecurityBand() {
  return (
    <section className="section">
      <div className="shell">
        <div className="relative overflow-hidden rounded-xl bg-inverse px-6 py-10 text-on-inverse md:px-12 md:py-14">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute -right-32 -top-40 h-[28rem] w-[28rem] rounded-full border border-on-inverse/10" />
            <div className="absolute -right-16 -top-24 h-[20rem] w-[20rem] rounded-full border border-on-inverse/10" />
            <div className="absolute -right-4 -top-8 h-[12rem] w-[12rem] rounded-full border border-accent/30" />
          </div>

          <div className="relative grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="flex items-center gap-2 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-on-inverse/70">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                Trust & security
              </p>
              <h2 className="mt-4 font-display text-display-md text-balance">
                Security isn&apos;t a page in the footer.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-on-inverse/75">
                It is the reason the numbers can be trusted. MONTRA is built
                around least-privilege access, strong authentication by default,
                and a plain-language commitment to what happens to your data.
              </p>
              <Link
                href="/security"
                className="mt-8 inline-flex h-11 items-center gap-2 rounded-pill border border-on-inverse/25 px-5 text-sm font-medium transition-colors hover:bg-on-inverse/10"
              >
                How we protect you
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>

            <div className="lg:col-span-6">
              <div className="grid overflow-hidden rounded-lg border border-on-inverse/15 bg-on-inverse/15 sm:grid-cols-2 sm:gap-px">
                {trustPoints.map((point) => {
                  const Icon = icons[point.icon as keyof typeof icons] ?? LockKeyhole;
                  return (
                    <div key={point.title} className="bg-inverse p-5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent text-accent-ink">
                        <Icon className="h-3.5 w-3.5" aria-hidden />
                      </span>
                      <h3 className="mt-4 font-display text-[0.8125rem] font-semibold leading-snug">
                        {point.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-on-inverse/70">
                        {point.body}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <ul className="relative mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-on-inverse/15 pt-5 text-[0.625rem] uppercase tracking-[0.14em] text-on-inverse/75">
            {["AES-256", "TLS 1.3", "Passkeys", "Session isolation", "No data resale"].map(
              (item) => (
                <li key={item}>{item}</li>
              ),
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
