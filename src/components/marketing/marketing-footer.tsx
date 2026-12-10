import Link from "next/link";
import { ArrowUpRight, Github, MapPin } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { Marquee } from "@/components/motion/marquee";
import { NewsletterForm } from "./newsletter-form";
import { footerNav, site } from "@/lib/site";

export function MarketingFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg">
      <div className="shell">
        <div className="grid gap-12 py-14 md:grid-cols-12 md:py-18">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-5 max-w-xs font-display text-xl font-medium leading-snug tracking-tight text-ink">
              Money should feel legible, not loud.
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              MONTRA is a digital banking workspace for people and teams:
              accounts, cards, budgets and payments in one considered place.
            </p>
            <div className="mt-7 max-w-sm">
              <NewsletterForm />
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
              <a
                href={site.githubRepo}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 font-medium text-ink transition-colors hover:text-accent-text"
              >
                <Github className="h-3.5 w-3.5" aria-hidden />
                Download the source
              </a>
              <span className="text-muted">Free & open source</span>
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              All systems operational
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 md:col-span-7">
            {footerNav.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2 className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-muted">
                  {column.title}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="link-underline text-[0.8125rem] text-ink/75 transition-colors hover:text-ink"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-5 border-t border-line py-6 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="tabular">© 2026 MONTRA Financial Technologies</span>
            <span className="hidden h-3 w-px bg-line md:block" aria-hidden />
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3 w-3" aria-hidden />
              San Francisco, CA
            </span>
            <span className="hidden h-3 w-px bg-line md:block" aria-hidden />
            <a
              href={`mailto:${site.email}`}
              className="link-underline inline-flex items-center gap-1 text-ink/70 hover:text-ink"
            >
              {site.email}
              <ArrowUpRight className="h-3 w-3" aria-hidden />
            </a>
            <span className="hidden h-3 w-px bg-line md:block" aria-hidden />
            <span>
              Built by{" "}
              <a
                href={site.author.url}
                target="_blank"
                rel="noreferrer noopener"
                className="link-underline font-medium text-ink"
              >
                Jawad Iftikhar
              </a>
            </span>
          </div>
          <p className="max-w-md text-[0.6875rem] leading-relaxed text-muted md:text-right">
            MONTRA is a product concept. Banking, card and payment experiences
            shown are simulated, and names, quotes and figures are illustrative.
          </p>
        </div>
      </div>

      <div className="pointer-events-none select-none pb-2 pt-4" aria-hidden>
        <Marquee duration={70} className="opacity-[0.07]">
          {Array.from({ length: 3 }).map((_, index) => (
            <span
              key={index}
              className="px-6 font-display text-[clamp(4rem,15vw,13rem)] font-extrabold leading-[0.8] tracking-[-0.07em] text-ink"
            >
              MONTRA<span className="text-accent">.</span>
            </span>
          ))}
        </Marquee>
      </div>
    </footer>
  );
}
