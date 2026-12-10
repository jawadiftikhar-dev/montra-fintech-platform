"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Magnetic } from "@/components/motion/magnetic";
import { buttonStyles } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section className="section home-cta">
      <div className="shell">
        <div className="home-cta__band">
          <div aria-hidden className="home-cta__decor">
            <div className="home-cta__ring home-cta__ring--lg" />
            <div className="home-cta__ring home-cta__ring--sm" />
            <span className="home-cta__ghost">M</span>
          </div>

          <div className="home-cta__content">
            <p className="home-cta__kicker">
              <span className="home-cta__kicker-dot" aria-hidden />
              Open in minutes
            </p>
            <h2 className="home-cta__title display-lg">
              Ready to see your money clearly?
            </h2>
            <p className="home-cta__body">
              Start with the free plan, explore the demo workspace, or bring
              your whole team. No card required and nothing to cancel.
            </p>
            <div className="home-cta__actions">
              <Magnetic strength={0.16}>
                <Link href="/signup" className="home-cta__primary">
                  Open an account
                  <ArrowUpRight className="home-icon home-icon--md" aria-hidden />
                </Link>
              </Magnetic>
              <Link
                href="/contact"
                className={buttonStyles({
                  variant: "outline",
                  size: "lg",
                  className: "home-cta__secondary",
                })}
              >
                Talk to us
                <ArrowRight className="home-icon home-icon--md" aria-hidden />
              </Link>
            </div>
            <p className="home-cta__note">
              Free plan forever · Demo workspace available · Personal and
              business
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
