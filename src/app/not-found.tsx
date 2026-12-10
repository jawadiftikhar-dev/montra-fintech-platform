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
    <div className="relative flex min-h-dvh flex-col overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="ledger-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_70%_60%_at_40%_0%,black_20%,transparent_75%)]" />
        <div className="absolute -right-32 top-0 h-[26rem] w-[26rem] rounded-full bg-accent/[0.07] blur-[100px]" />
      </div>

      <header className="shell flex h-20 shrink-0 items-center justify-between">
        <Logo />
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3 w-3" aria-hidden />
          Home
        </Link>
      </header>

      <main className="shell flex flex-1 flex-col justify-center py-14">
        <p className="flex items-center gap-2 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
          Error · 404
        </p>
        <div className="mt-4 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <h1 className="font-display text-[clamp(6rem,22vw,16rem)] font-extrabold leading-[0.74] tracking-[-0.07em]">
            404<span className="text-accent">.</span>
          </h1>
          <div className="max-w-sm md:pb-4">
            <h2 className="font-display text-xl font-semibold tracking-tight">
              This page moved, or never existed.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Old links have a way of outliving the pages they point to. Here
              are four better destinations.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link href="/" className={buttonStyles({ variant: "accent", size: "md" })}>
                Back home
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
              <Link href="/dashboard" className={buttonStyles({ variant: "outline", size: "md" })}>
                Open dashboard
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((destination) => (
            <Link
              key={destination.href}
              href={destination.href}
              className="group flex flex-col bg-surface p-5 transition-colors hover:bg-raised/40"
            >
              <div className="flex items-center justify-between">
                <destination.icon className="h-4 w-4 text-muted" aria-hidden />
                <ArrowUpRight className="h-3.5 w-3.5 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" aria-hidden />
              </div>
              <p className="mt-8 font-display text-sm font-semibold tracking-tight">
                {destination.label}
              </p>
              <p className="mt-0.5 text-xs text-muted">{destination.note}</p>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
