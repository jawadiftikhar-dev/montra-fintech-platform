import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/ui/logo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="auth-shell">
      <header className="auth-shell__header shell">
        <Logo />
        <Link
          href="/"
          className="auth-shell__back"
        >
          Back to site
          <ArrowUpRight className="auth-shell__back-icon" aria-hidden />
        </Link>
      </header>
      <main className="auth-shell__main">{children}</main>
      <footer className="auth-shell__footer shell">
        <span>© 2026 MONTRA Financial Technologies</span>
        <span>Demo experience · banking is simulated</span>
      </footer>
    </div>
  );
}
