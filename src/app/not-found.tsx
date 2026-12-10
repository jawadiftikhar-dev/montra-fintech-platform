import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  ChartLine,
  LayoutDashboard,
  ShieldCheck,
} from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { buttonStyles } from "@/components/ui/button";

const destinations = [
  { label: "Features", href: "/features", icon: ChartLine, note: "Eight tools, one workspace" },
  { label: "Dashboard demo", href: "/dashboard", icon: LayoutDashboard, note: "The product, interactive" },
  { label: "The Ledger", href: "/blog", icon: BookOpen, note: "Writing on money" },
  { label: "Security", href: "/security", icon: ShieldCheck, note: "How we protect you" },
];

export default function NotFound() {
  return (
    <div className="notfound">
      <header className="shell notfound__top">
        <Logo />
        <Link href="/" className="notfound__home">
          <ArrowLeft size={12} aria-hidden />
          Home
        </Link>
      </header>

      <main className="shell notfound__main">
        <p className="notfound__eyebrow">
          <span className="notfound__dot" aria-hidden />
          Error · 404
        </p>

        <div className="notfound__hero">
          <h1 className="notfound__code">
            404<span>.</span>
          </h1>
          <div className="notfound__copy">
            <h2 className="notfound__title">This page moved, or never existed.</h2>
            <p className="notfound__text">
              Old links have a way of outliving the pages they point to. Here
              are four better destinations.
            </p>
            <div className="notfound__actions">
              <Link href="/" className={buttonStyles({ variant: "accent", size: "md" })}>
                Back home
                <ArrowUpRight size={14} aria-hidden />
              </Link>
              <Link href="/dashboard" className={buttonStyles({ variant: "outline", size: "md" })}>
                Open dashboard
              </Link>
            </div>
          </div>
        </div>

        <div className="notfound__grid">
          {destinations.map((destination) => (
            <Link
              key={destination.href}
              href={destination.href}
              className="notfound__card"
            >
              <div className="notfound__card-top">
                <destination.icon size={16} aria-hidden />
                <ArrowUpRight className="notfound__card-arrow" size={14} aria-hidden />
              </div>
              <p className="notfound__card-label">{destination.label}</p>
              <p className="notfound__card-note">{destination.note}</p>
            </Link>
          ))}
        </div>
      </main>

      <div aria-hidden className="notfound__backdrop" />
    </div>
  );
}
