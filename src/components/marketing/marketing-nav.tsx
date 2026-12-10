"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { buttonStyles } from "@/components/ui/button";
import { marketingNav, site } from "@/lib/site";
import { cn } from "@/lib/utils";

const MENU_EASE = [0.22, 1, 0.36, 1] as const;

export function MarketingNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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
      <header className={cn("site-header", scrolled && "is-scrolled")}>
        <div className="shell">
          <div className="site-header__bar">
            <Logo markClassName="logo__mark--sm" />

            <nav aria-label="Primary" className="site-nav">
              {marketingNav.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn("site-nav__link", active && "is-active")}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="site-nav__indicator"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    )}
                    <span className="site-nav__label">{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="site-actions">
              <a
                href={site.githubRepo}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Download MONTRA source on GitHub"
                title="Download the source on GitHub"
                className="icon-btn site-actions__github"
              >
                <Github size={16} aria-hidden />
              </a>
              <ThemeToggle />
              <Link href="/login" className="site-actions__signin">
                Sign in
              </Link>
              <Link
                href="/signup"
                className={buttonStyles({
                  variant: "accent",
                  size: "sm",
                  className: "site-actions__cta",
                })}
              >
                Open account
                <ArrowUpRight size={14} aria-hidden />
              </Link>
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                className="icon-btn site-menu-btn"
              >
                <Menu size={16} aria-hidden />
              </button>
            </div>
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
            className="mobile-menu"
          >
            <div className="shell mobile-menu__head">
              <Logo />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                autoFocus
                className="icon-btn"
              >
                <X size={16} aria-hidden />
              </button>
            </div>

            <nav aria-label="Mobile" className="shell mobile-menu__nav">
              {marketingNav.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.06 + index * 0.055,
                    duration: 0.5,
                    ease: MENU_EASE,
                  }}
                >
                  <Link href={item.href} className="mobile-menu__link">
                    <span className="mobile-menu__group">
                      <span className="mobile-menu__index">0{index + 1}</span>
                      <span className="mobile-menu__label">{item.label}</span>
                    </span>
                    <ArrowUpRight className="mobile-menu__arrow" size={20} aria-hidden />
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.4 }}
              className="shell mobile-menu__actions"
            >
              <Link href="/signup" className={buttonStyles({ variant: "accent", size: "lg" })}>
                Open account
                <ArrowUpRight size={16} aria-hidden />
              </Link>
              <Link href="/login" className={buttonStyles({ variant: "outline", size: "lg" })}>
                Sign in
              </Link>
              <a
                href={site.githubRepo}
                target="_blank"
                rel="noreferrer noopener"
                className={buttonStyles({
                  variant: "ghost",
                  size: "md",
                  className: "mobile-menu__source",
                })}
              >
                <Github size={16} aria-hidden />
                Download the source
              </a>
              <p className="mobile-menu__note">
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
