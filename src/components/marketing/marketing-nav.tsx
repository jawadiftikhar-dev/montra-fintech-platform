"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Github, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { buttonStyles } from "@/components/ui/button";
import { marketingNav, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function MarketingNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 40,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="shell pt-3 md:pt-4">
          <div
            className={cn(
              "relative flex h-14 items-center justify-between gap-3 rounded-pill border px-2.5 transition-[background-color,border-color,box-shadow] duration-500 md:px-3",
              scrolled
                ? "border-line bg-bg/80 shadow-soft backdrop-blur-xl"
                : "border-transparent bg-transparent",
            )}
          >
            <Logo className="pl-1.5" markClassName="h-7 w-7" />

            <nav
              aria-label="Primary"
              className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 rounded-pill p-1 lg:flex"
            >
              {marketingNav.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative rounded-pill px-3.5 py-1.5 text-[0.8125rem] font-medium transition-colors duration-200",
                      active ? "text-ink" : "text-muted hover:text-ink",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-pill bg-raised"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-1.5">
              <a
                href={site.githubRepo}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Download MONTRA source on GitHub"
                title="Download the source on GitHub"
                className="hidden h-9 w-9 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-raised sm:inline-flex"
              >
                <Github className="h-4 w-4" aria-hidden />
              </a>
              <ThemeToggle />
              <Link
                href="/login"
                className="hidden rounded-pill px-3 py-2 text-[0.8125rem] font-medium text-muted transition-colors hover:text-ink sm:inline-flex"
              >
                Sign in
              </Link>
              <Link
                href="/signup"
                className={buttonStyles({
                  variant: "accent",
                  size: "sm",
                  className: "hidden pr-3 sm:inline-flex",
                })}
              >
                Open account
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-raised lg:hidden"
              >
                <Menu className="h-4 w-4" />
              </button>
            </div>

            <motion.span
              aria-hidden
              style={{ scaleX: progress }}
              className="absolute inset-x-4 bottom-0 h-px origin-left rounded-full bg-accent/70"
            />
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] flex flex-col bg-bg lg:hidden"
          >
            <div className="shell flex h-[4.75rem] items-center justify-between">
              <Logo />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                autoFocus
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-raised"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav
              aria-label="Mobile"
              className="shell flex flex-1 flex-col justify-center gap-1 overflow-y-auto py-8"
            >
              {marketingNav.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.06 + index * 0.055,
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    href={item.href}
                    className="group flex items-baseline justify-between border-b border-line py-4"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="text-[0.6875rem] tabular text-muted">
                        0{index + 1}
                      </span>
                      <span className="font-display text-[2rem] font-semibold tracking-[-0.03em] text-ink">
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 -translate-x-1 text-muted transition-transform duration-300 group-hover:translate-x-0 group-hover:text-accent-text" />
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.4 }}
              className="shell flex flex-col gap-2.5 pb-8"
            >
              <Link
                href="/signup"
                className={buttonStyles({ variant: "accent", size: "lg" })}
              >
                Open account
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/login"
                className={buttonStyles({ variant: "outline", size: "lg" })}
              >
                Sign in
              </Link>
              <a
                href={site.githubRepo}
                target="_blank"
                rel="noreferrer noopener"
                className={buttonStyles({
                  variant: "ghost",
                  size: "md",
                  className: "text-muted",
                })}
              >
                <Github className="h-4 w-4" aria-hidden />
                Download the source
              </a>
              <p className="mt-2 text-[0.6875rem] leading-relaxed text-muted">
                MONTRA is a product concept. Banking experiences shown are
                simulated.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
