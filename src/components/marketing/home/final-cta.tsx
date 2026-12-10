"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Magnetic } from "@/components/motion/magnetic";
import { buttonStyles } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section className="section pb-10 pt-0 md:pb-16">
      <div className="shell">
        <div className="relative overflow-hidden rounded-xl bg-accent px-6 py-12 text-accent-ink md:px-14 md:py-16">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute -bottom-24 -right-16 h-64 w-64 rounded-full border border-accent-ink/15" />
            <div className="absolute -bottom-12 -right-4 h-40 w-40 rounded-full border border-accent-ink/15" />
            <span className="absolute right-8 top-1/2 hidden -translate-y-1/2 select-none font-display text-[16rem] font-extrabold leading-none tracking-[-0.08em] text-accent-ink/[0.06] lg:block">
              M
            </span>
          </div>

          <div className="relative max-w-2xl">
            <p className="flex items-center gap-2 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-accent-ink/80">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-ink/80" aria-hidden />
              Open in minutes
            </p>
            <h2 className="mt-4 text-display-lg text-balance">
              Ready to see your money clearly?
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-accent-ink/85">
              Start with the free plan, explore the demo workspace, or bring
              your whole team. No card required and nothing to cancel.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <Magnetic strength={0.16}>
                <Link
                  href="/signup"
                  className="inline-flex h-[3.25rem] items-center justify-center gap-2 rounded-pill bg-accent-ink px-7 text-[0.9375rem] font-medium text-accent transition-[transform,opacity] hover:opacity-90 active:scale-[0.98]"
                >
                  Open an account
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </Link>
              </Magnetic>
              <Link
                href="/contact"
                className={buttonStyles({
                  variant: "outline",
                  size: "lg",
                  className: "border-accent-ink/25 text-accent-ink hover:border-accent-ink/50 hover:bg-accent-ink/5",
                })}
              >
                Talk to us
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <p className="mt-6 text-[0.6875rem] text-accent-ink/80">
              Free plan forever · Demo workspace available · Personal and
              business
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
