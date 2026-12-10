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
    <section className="shell flex flex-1 items-center py-8 md:py-12">
      <div className="grid w-full gap-8 lg:grid-cols-12">
        <div className="hidden lg:col-span-5 lg:block">
          <div className="relative flex h-full min-h-[34rem] flex-col justify-between overflow-hidden rounded-xl bg-accent p-9 text-accent-ink xl:p-11">
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full border border-accent-ink/10" />
              <div className="absolute -bottom-16 -left-8 h-52 w-52 rounded-full border border-accent-ink/10" />
              <span className="absolute right-6 top-1/2 select-none font-display text-[12rem] font-extrabold leading-none tracking-[-0.08em] text-accent-ink/[0.06]">
                M
              </span>
            </div>

            <p className="relative flex items-center gap-2 text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-accent-ink/80">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-ink/60" aria-hidden />
              Three minutes, honestly
            </p>

            <div className="relative">
              <h2 className="max-w-xs font-display text-[1.9rem] font-semibold leading-[1.1] tracking-[-0.035em]">
                A clearer view,
                <br />
                in three steps.
              </h2>
              <ol className="mt-8 space-y-5">
                {steps.map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-accent-ink/25 text-[0.625rem] font-semibold tabular">
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-[0.8125rem] font-semibold">{step.title}</p>
                      <p className="mt-0.5 max-w-[15rem] text-xs leading-relaxed text-accent-ink/85">
                        {step.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <p className="relative border-t border-accent-ink/15 pt-4 text-[0.625rem] text-accent-ink/80">
              No card required · Demo workspace available · Cancel nothing
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center lg:col-span-6 lg:col-start-7">
          <SignupForm />
        </div>
      </div>
    </section>
  );
}
