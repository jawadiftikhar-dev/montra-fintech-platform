import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";
import { Sparkline } from "@/components/charts/sparkline";

export const metadata: Metadata = {
  title: "Sign in",
  description:
    "Sign in to your MONTRA workspace to manage accounts, cards, budgets and payments.",
  alternates: { canonical: "/login" },
};

export default function LoginPage() {
  return (
    <section className="auth-page shell">
      <div className="auth-split">
        <div className="auth-split__form">
          <LoginForm />
        </div>

        <div className="auth-split__aside">
          <div className="auth-brand auth-brand--workspace">
            <div aria-hidden className="auth-brand__decor">
              <div className="auth-brand__ring auth-brand__ring--outer" />
              <div className="auth-brand__ring auth-brand__ring--mid" />
              <div className="auth-brand__ring auth-brand__ring--accent" />
            </div>

            <p className="auth-brand__kicker">
              <span className="auth-brand__dot" aria-hidden />
              MONTRA workspace
            </p>

            <div className="auth-brand__quote-wrap">
              <p className="auth-brand__quote">
                “Money should feel legible, not loud.”
              </p>
              <p className="auth-brand__lede">
                One workspace for accounts, cards, budgets, payments and the
                business next to your life.
              </p>
            </div>

            <div className="auth-brand__card">
              <div className="auth-brand__card-head">
                <div>
                  <p className="auth-brand__card-label">
                    Total balance
                  </p>
                  <p className="auth-brand__card-amount tabular">
                    Rs 36,069,927.60
                  </p>
                </div>
                <span className="auth-brand__card-badge">
                  +2.4%
                </span>
              </div>
              <div className="auth-brand__spark">
                <Sparkline
                  values={[58, 62, 60, 68, 64, 72, 69, 78, 74, 84, 80, 92]}
                  height={40}
                  className="auth-brand__spark-svg"
                  stroke="rgb(var(--on-inverse) / 0.85)"
                  strokeWidth={1.5}
                  animate={false}
                />
              </div>
              <div className="auth-brand__card-foot">
                <span>4 accounts</span>
                <span>Passkeys</span>
                <span>Demo data</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
