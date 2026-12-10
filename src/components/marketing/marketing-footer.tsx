import Link from "next/link";
import { ArrowUpRight, Github, MapPin } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { Marquee } from "@/components/motion/marquee";
import { NewsletterForm } from "./newsletter-form";
import { footerNav, site } from "@/lib/site";

export function MarketingFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Logo />
            <p className="site-footer__statement">
              Money should feel legible, not loud.
            </p>
            <p className="site-footer__blurb">
              MONTRA is a digital banking workspace for people and teams:
              accounts, cards, budgets and payments in one considered place.
            </p>
            <div className="site-footer__newsletter">
              <NewsletterForm />
            </div>
            <div className="site-footer__source">
              <a href={site.githubRepo} target="_blank" rel="noreferrer noopener">
                <Github size={14} aria-hidden />
                Download the source
              </a>
              <span>Free &amp; open source</span>
            </div>
            <div className="site-footer__status">
              <span className="status-dot" aria-hidden />
              All systems operational
            </div>
          </div>

          <div className="site-footer__cols">
            {footerNav.map((column) => (
              <nav key={column.title} aria-label={column.title} className="footer-col">
                <h2 className="footer-col__title">{column.title}</h2>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="site-footer__bottom">
          <div className="site-footer__meta">
            <span className="tabular">© 2026 MONTRA Financial Technologies</span>
            <span className="site-footer__rule" aria-hidden />
            <span>
              <MapPin size={12} aria-hidden />
              San Francisco, CA
            </span>
            <span className="site-footer__rule" aria-hidden />
            <a href={`mailto:${site.email}`}>
              {site.email}
              <ArrowUpRight size={12} aria-hidden />
            </a>
            <span className="site-footer__rule" aria-hidden />
            <span>
              Built by{" "}
              <a href={site.author.url} target="_blank" rel="noreferrer noopener">
                Jawad Iftikhar
              </a>
            </span>
          </div>
          <p className="site-footer__disclaimer">
            MONTRA is a product concept. Banking, card and payment experiences
            shown are simulated, and names, quotes and figures are illustrative.
          </p>
        </div>
      </div>

      <div aria-hidden className="site-footer__marquee">
        <Marquee duration={70}>
          {Array.from({ length: 3 }).map((_, index) => (
            <span key={index} className="site-footer__marquee-word">
              MONTRA<span>.</span>
            </span>
          ))}
        </Marquee>
      </div>
    </footer>
  );
}
