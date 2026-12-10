"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeftRight,
  ArrowUpRight,
  ChartLine,
  ChevronDown,
  CreditCard,
  Github,
  Landmark,
  Layers,
  Menu,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  Wallet,
  X,
} from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { buttonStyles } from "@/components/ui/button";
import { marketingNav, site } from "@/lib/site";
import { cn } from "@/lib/utils";

const MENU_EASE = [0.22, 1, 0.36, 1] as const;

const megaColumns = [
  {
    title: "Banking",
    links: [
      {
        label: "Money management",
        desc: "Balances, bills and forecast",
        href: "/features/money-management",
        icon: Wallet,
      },
      {
        label: "Accounts",
        desc: "Four accounts, one view",
        href: "/dashboard/accounts",
        icon: Landmark,
      },
      {
        label: "Payments",
        desc: "Send with the full context",
        href: "/dashboard/payments",
        icon: Send,
      },
    ],
  },
  {
    title: "Plan & grow",
    links: [
      {
        label: "Budgets",
        desc: "Limits that update live",
        href: "/dashboard/budgets",
        icon: Target,
      },
      {
        label: "Analytics",
        desc: "Answers, not more charts",
        href: "/dashboard/analytics",
        icon: ChartLine,
      },
      {
        label: "Cards",
        desc: "Virtual first, freeze instantly",
        href: "/features/cards",
        icon: CreditCard,
      },
      {
        label: "Multi-account",
        desc: "Personal and business, separated",
        href: "/features/multi-account",
        icon: Layers,
      },
    ],
  },
  {
    title: "Company",
    links: [
      {
        label: "Security",
        desc: "How we protect your data",
        href: "/security",
        icon: ShieldCheck,
      },
      {
        label: "Business",
        desc: "Team cards and approvals",
        href: "/business",
        icon: ArrowLeftRight,
      },
      {
        label: "Pricing",
        desc: "Free, Pro and Business",
        href: "/pricing",
        icon: Sparkles,
      },
      {
        label: "All features",
        desc: "The complete product tour",
        href: "/features",
        icon: ArrowUpRight,
      },
    ],
  },
];

export function MarketingNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMegaOpen(false);
  }, [pathname]);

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

  useEffect(() => {
    if (!megaOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setMegaOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMegaOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [megaOpen]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          "site-header",
          scrolled && "is-scrolled",
          megaOpen && "is-mega-open",
        )}
        onMouseLeave={() => setMegaOpen(false)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node)) {
            setMegaOpen(false);
          }
        }}
      >
        <div className="shell">
          <div className="site-header__bar">
            <Logo markClassName="logo__mark--sm" />

            <nav aria-label="Primary" className="site-nav">
              {marketingNav.map((item) => {
                const active = isActive(item.href);

                if (item.label === "Product") {
                  return (
                    <div
                      key={item.href}
                      className="site-nav__item"
                      onMouseEnter={() => setMegaOpen(true)}
                    >
                      <button
                        type="button"
                        className={cn("site-nav__link", active && "is-active")}
                        aria-expanded={megaOpen}
                        aria-controls="product-megamenu"
                        aria-haspopup="true"
                        onClick={() => setMegaOpen((value) => !value)}
                      >
                        {active && (
                          <motion.span
                            layoutId="nav-active-pill"
                            className="site-nav__indicator"
                            transition={{ type: "spring", stiffness: 420, damping: 36 }}
                          />
                        )}
                        <span className="site-nav__label">
                          Product
                          <ChevronDown
                            size={12}
                            aria-hidden
                            className={cn("site-nav__caret", megaOpen && "is-open")}
                          />
                        </span>
                      </button>
                    </div>
                  );
                }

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

        <AnimatePresence>
          {megaOpen && (
            <motion.div
              key="product-megamenu"
              id="product-megamenu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: MENU_EASE }}
              className="mega"
              onMouseEnter={() => setMegaOpen(true)}
            >
              <div className="shell mega__inner">
                <div className="mega__grid">
                  {megaColumns.map((column) => (
                    <div key={column.title} className="mega__col">
                      <p className="mega__title">{column.title}</p>
                      <ul className="mega__list">
                        {column.links.map((link) => (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              className="mega__link"
                              onClick={() => setMegaOpen(false)}
                            >
                              <span className="mega__link-icon">
                                <link.icon size={15} aria-hidden />
                              </span>
                              <span>
                                <span className="mega__link-title">{link.label}</span>
                                <span className="mega__link-desc">{link.desc}</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}

                  <div className="mega__promo">
                    <div>
                      <p className="mega__promo-eyebrow">
                        <span className="status-dot" aria-hidden />
                        Interactive demo
                      </p>
                      <p className="mega__promo-title">
                        The whole product, nine pages deep.
                      </p>
                      <p className="mega__promo-text">
                        Real interactions, sample data, no sign-up. The fastest
                        way to judge the template.
                      </p>
                    </div>
                    <Link
                      href="/dashboard"
                      onClick={() => setMegaOpen(false)}
                      className={buttonStyles({
                        variant: "accent",
                        size: "sm",
                        className: "mega__promo-cta",
                      })}
                    >
                      Open dashboard
                      <ArrowUpRight size={14} aria-hidden />
                    </Link>
                  </div>
                </div>

                <div className="mega__foot">
                  <span>Free and open source · MIT</span>
                  <a
                    href={site.githubRepo}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mega__foot-link"
                  >
                    <Github size={13} aria-hidden />
                    Download the source
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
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
