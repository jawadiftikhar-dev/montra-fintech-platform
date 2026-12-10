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
    <section
      ref={sectionRef}
      className="relative overflow-hidden pb-14 pt-28 sm:pt-32 lg:pb-20 lg:pt-36"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="ledger-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,black_25%,transparent_75%)]" />
        <div className="absolute -right-40 -top-24 h-[36rem] w-[36rem] rounded-full bg-accent/[0.09] blur-[110px]" />
        <div className="absolute -left-40 top-1/3 h-[28rem] w-[28rem] rounded-full bg-chart3/[0.06] blur-[100px]" />
        <span
          data-parallax="ghost"
          className="absolute right-[6%] top-24 hidden select-none font-display text-[13rem] font-extrabold leading-none tracking-[-0.08em] text-ink/[0.035] lg:block"
        >
          M
        </span>
      </div>

      <div className="shell">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5 xl:col-span-6">
            <h1 className="text-display-xl sm:text-display-2xl lg:text-[clamp(3.2rem,5.2vw,4.9rem)]">
              {lines.map((line, index) => (
                <span key={line} className="block overflow-hidden pb-[0.06em]">
                  <motion.span
                    initial={reduce ? false : { y: "112%" }}
                    animate={{ y: 0 }}
                    transition={{
                      duration: 0.85,
                      delay: 0.08 + index * 0.09,
                      ease: EASE,
                    }}
                    className="block"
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
              className="mt-6 max-w-md text-[0.9375rem] leading-relaxed text-muted sm:text-base"
            >
              MONTRA brings accounts, cards, budgets and business spending into
              one calm workspace, with the numbers already thought through.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.42, ease: EASE }}
              className="mt-8 flex flex-wrap items-center gap-2.5"
            >
              <Magnetic strength={0.18}>
                <Link
                  href="/signup"
                  className={buttonStyles({ variant: "accent", size: "lg" })}
                >
                  Open an account
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </Link>
              </Magnetic>
              <Link
                href="/dashboard"
                className={buttonStyles({ variant: "outline", size: "lg" })}
              >
                Explore the dashboard
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </motion.div>

            <motion.ul
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs text-muted"
            >
              {["No hidden fees", "Cancel anytime", "Personal + business", "Open source"].map(
                (item) => (
                  <li key={item} className="flex items-center gap-1.5">
                    <Check className="h-3 w-3 text-accent-text" aria-hidden />
                    {item}
                  </li>
                ),
              )}
            </motion.ul>
          </div>

          <div className="lg:col-span-7 xl:col-span-6">
            <div data-parallax="panel" className="pb-6">
              <HeroDashboard />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
