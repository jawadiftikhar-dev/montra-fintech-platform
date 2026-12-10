import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/ui/logo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="shell flex h-20 shrink-0 items-center justify-between">
        <Logo />
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-ink"
        >
          Back to site
          <ArrowUpRight className="h-3 w-3" aria-hidden />
        </Link>
      </header>
      <main className="flex flex-1 flex-col">{children}</main>
      <footer className="shell flex flex-wrap items-center justify-between gap-2 py-5 text-[0.625rem] text-muted">
        <span>© 2026 MONTRA Financial Technologies</span>
        <span>Demo experience · banking is simulated</span>
      </footer>
    </div>
  );
}
