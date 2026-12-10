import type { Metadata } from "next";
import { SignupForm } from "@/components/auth/signup-form";

export const metadata: Metadata = {
  title: "Create account",
  description:
    "Create a MONTRA account. Start free with accounts, budgets, virtual cards and a clear financial overview.",
  alternates: { canonical: "/signup" },
};

const steps = [
  { title: "Create the workspace", body: "Name, email, one strong password. That's the whole form." },
  { title: "Add your accounts", body: "Checking, savings, business, investment, or just one to start." },
  { title: "Set a first budget", body: "We suggest a limit from your last three months. Edit it freely." },
];

export default function SignupPage() {
  return (
    <section className="auth-page shell">
      <div className="auth-split auth-split--signup">
        <div className="auth-split__aside">
          <div className="auth-brand auth-brand--accent">
            <div aria-hidden className="auth-brand__decor">
              <div className="auth-brand__ring auth-brand__ring--outer" />
              <div className="auth-brand__ring auth-brand__ring--mid" />
              <span className="auth-brand__monogram">
                M
              </span>
            </div>

            <p className="auth-brand__kicker">
              <span className="auth-brand__dot" aria-hidden />
              Three minutes, honestly
            </p>

            <div className="auth-brand__quote-wrap">
              <h2 className="auth-brand__title">
                A clearer view,
                <br />
                in three steps.
              </h2>
              <ol className="auth-brand__steps">
                {steps.map((step, index) => (
                  <li key={step.title} className="auth-brand__step">
                    <span className="auth-brand__step-num tabular">
                      {index + 1}
                    </span>
                    <div>
                      <p className="auth-brand__step-title">{step.title}</p>
                      <p className="auth-brand__step-body">
                        {step.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <p className="auth-brand__footnote">
              No card required · Demo workspace available · Cancel nothing
            </p>
          </div>
        </div>

        <div className="auth-split__form">
          <SignupForm />
        </div>
      </div>
    </section>
  );
}
