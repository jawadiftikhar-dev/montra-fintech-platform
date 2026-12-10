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
    <section className="shell flex flex-1 items-center py-8 md:py-12">
      <div className="grid w-full gap-8 lg:grid-cols-12">
        <div className="flex items-center justify-center lg:col-span-6 xl:col-span-5">
          <LoginForm />
        </div>

        <div className="hidden lg:col-span-6 lg:col-start-7 lg:block">
          <div className="relative flex h-full min-h-[34rem] flex-col justify-between overflow-hidden rounded-xl bg-inverse p-9 text-on-inverse xl:p-11">
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-on-inverse/10" />
              <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full border border-on-inverse/10" />
              <div className="absolute -right-2 top-8 h-24 w-24 rounded-full border border-accent/40" />
            </div>

            <p className="relative flex items-center gap-2 text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-on-inverse/70">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
              MONTRA workspace
            </p>

            <div className="relative">
              <p className="max-w-sm font-display text-[1.75rem] font-semibold leading-[1.15] tracking-[-0.03em] xl:text-[2rem]">
                “Money should feel legible, not loud.”
              </p>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-on-inverse/75">
                One workspace for accounts, cards, budgets, payments and the
                business next to your life.
              </p>
            </div>

            <div className="relative rounded-lg border border-on-inverse/15 bg-on-inverse/[0.06] p-4 backdrop-blur">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[0.5625rem] uppercase tracking-[0.14em] text-on-inverse/70">
                    Total balance
                  </p>
                  <p className="mt-1 font-display text-xl font-semibold tracking-tight tabular">
                    $128,821.17
                  </p>
                </div>
                <span className="rounded-pill bg-accent px-1.5 py-0.5 text-[0.5rem] font-semibold text-accent-ink">
                  +2.4%
                </span>
              </div>
              <div className="mt-2 h-10">
                <Sparkline
                  values={[58, 62, 60, 68, 64, 72, 69, 78, 74, 84, 80, 92]}
                  height={40}
                  className="h-full w-full"
                  stroke="rgb(var(--on-inverse) / 0.85)"
                  strokeWidth={1.5}
                  animate={false}
                />
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-on-inverse/10 pt-2 text-[0.5rem] uppercase tracking-wider text-on-inverse/70">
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
