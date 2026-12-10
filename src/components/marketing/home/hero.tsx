"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { HeroDashboard } from "./hero-dashboard";
import { Magnetic } from "@/components/motion/magnetic";
import { buttonStyles } from "@/components/ui/button";

const EASE = [0.22, 1, 0.36, 1] as const;

const lines = ["Money,", "minus the noise."];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    let cancelled = false;
    let ctx: { revert: () => void } | undefined;

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !sectionRef.current) return;
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        gsap.to("[data-parallax='panel']", {
          y: 56,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });
        gsap.to("[data-parallax='ghost']", {
          yPercent: 18,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      }, sectionRef);
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [reduce]);

  return (
    <section ref={sectionRef} className="home-hero">
      <div aria-hidden className="home-hero__backdrop">
        <div className="home-hero__grid" />
        <div className="home-hero__glow home-hero__glow--accent" />
        <div className="home-hero__glow home-hero__glow--gold" />
        <span data-parallax="ghost" className="home-hero__ghost">
          M
        </span>
      </div>

      <div className="shell">
        <div className="home-hero__layout">
          <div className="home-hero__copy">
            <h1 className="home-hero__title display-xl">
              {lines.map((line, index) => (
                <span key={line} className="home-hero__line">
                  <motion.span
                    initial={reduce ? false : { y: "112%" }}
                    animate={{ y: 0 }}
                    transition={{
                      duration: 0.85,
                      delay: 0.08 + index * 0.09,
                      ease: EASE,
                    }}
                    className="home-hero__line-inner"
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32, ease: EASE }}
              className="home-hero__lede"
            >
              MONTRA brings accounts, cards, budgets and business spending into
              one calm workspace, with the numbers already thought through.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.42, ease: EASE }}
              className="home-hero__actions"
            >
              <Magnetic strength={0.18}>
                <Link
                  href="/signup"
                  className={buttonStyles({ variant: "accent", size: "lg" })}
                >
                  Open an account
                  <ArrowUpRight className="home-icon home-icon--md" aria-hidden />
                </Link>
              </Magnetic>
              <Link
                href="/dashboard"
                className={buttonStyles({ variant: "outline", size: "lg" })}
              >
                Explore the dashboard
                <ArrowRight className="home-icon home-icon--md" aria-hidden />
              </Link>
            </motion.div>

            <motion.ul
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="home-hero__assurances"
            >
              {["No hidden fees", "Cancel anytime", "Personal + business", "Open source"].map(
                (item) => (
                  <li key={item} className="home-hero__assurance">
                    <Check
                      className="home-icon home-icon--xs home-hero__assurance-icon"
                      aria-hidden
                    />
                    {item}
                  </li>
                ),
              )}
            </motion.ul>
          </div>

          <div className="home-hero__stage">
            <div data-parallax="panel" className="home-hero__dashboard">
              <HeroDashboard />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
