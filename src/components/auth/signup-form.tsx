"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { Field, Input } from "@/components/ui/input";
import { PasswordInput } from "./password-input";
import { Button } from "@/components/ui/button";
import { passwordScore, strengthLabels } from "@/lib/password";

const schema = z.object({
  name: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Enter a valid email address."),
  password: z
    .string()
    .min(8, "At least 8 characters.")
    .regex(/[A-Z]/, "Include one uppercase letter.")
    .regex(/\d/, "Include one number."),
  terms: z
    .boolean()
    .refine((value) => value === true, "Please accept the terms to continue."),
});

type Values = z.infer<typeof schema>;

export function SignupForm() {
  const [done, setDone] = useState<Values | null>(null);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", password: "", terms: false },
  });

  const password = watch("password") ?? "";
  const score = passwordScore(password);

  async function onSubmit(values: Values) {
    await new Promise((resolve) => setTimeout(resolve, 900));
    setDone(values);
  }

  if (done) {
    return (
      <div className="w-full max-w-sm">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-ink">
          <Check className="h-5 w-5" aria-hidden />
        </span>
        <h1 className="mt-6 text-3xl font-semibold tracking-[-0.04em]">
          Your workspace is ready.
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Welcome, {done.name.split(" ")[0]}. This is a demo workspace, so
          nothing was actually created and no email was sent to{" "}
          <span className="text-ink">{done.email}</span>.
        </p>
        <div className="mt-6 space-y-2">
          <Link
            href="/dashboard"
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-pill bg-accent text-sm font-medium text-accent-ink transition-[background-color,transform] hover:bg-accent-strong active:scale-[0.99]"
          >
            Enter the dashboard
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link
            href="/pricing"
            className="inline-flex h-11 w-full items-center justify-center rounded-pill border border-line text-sm font-medium text-ink transition-colors hover:bg-raised"
          >
            Compare plans first
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-sm">
      <p className="flex items-center gap-2 text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
        Get started
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em] md:text-4xl">
        Open your account.
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Free plan, no card required. Upgrade only if it earns it.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-7 space-y-4">
        <Field label="Full name" htmlFor="signup-name" error={errors.name?.message}>
          <Input
            id="signup-name"
            autoComplete="name"
            placeholder="Jordan Ellis"
            aria-invalid={Boolean(errors.name)}
            {...register("name")}
          />
        </Field>
        <Field label="Email" htmlFor="signup-email" error={errors.email?.message}>
          <Input
            id="signup-email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
          />
        </Field>
        <Field label="Password" htmlFor="signup-password" error={errors.password?.message}>
          <PasswordInput
            id="signup-password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            aria-invalid={Boolean(errors.password)}
            {...register("password")}
          />
        </Field>

        {password.length > 0 && (
          <div aria-live="polite">
            <div className="flex gap-1">
              {[0, 1, 2, 3].map((index) => (
                <span
                  key={index}
                  className={`h-1 flex-1 rounded-full transition-colors ${
                    index < score
                      ? score <= 1
                        ? "bg-negative"
                        : score === 2
                          ? "bg-warning"
                          : score === 3
                            ? "bg-accent"
                            : "bg-positive"
                      : "bg-raised"
                  }`}
                />
              ))}
            </div>
            <p className="mt-1 text-[0.625rem] text-muted">
              Password strength: {strengthLabels[score]}
            </p>
          </div>
        )}

        <div>
          <label className="flex cursor-pointer items-start gap-2 text-xs leading-relaxed text-muted">
            <input
              type="checkbox"
              className="mt-0.5 h-3.5 w-3.5 rounded-xs border-line accent-accent"
              aria-invalid={Boolean(errors.terms)}
              {...register("terms")}
            />
            <span>
              I agree to the{" "}
              <Link href="/security#terms" className="text-ink underline decoration-accent underline-offset-2">
                terms
              </Link>{" "}
              and{" "}
              <Link href="/security#privacy" className="text-ink underline decoration-accent underline-offset-2">
                privacy policy
              </Link>
              .
            </span>
          </label>
          {errors.terms && (
            <p role="alert" className="mt-1 text-xs font-medium text-negative">
              {errors.terms.message}
            </p>
          )}
        </div>

        <Button type="submit" variant="accent" size="lg" disabled={isSubmitting} className="w-full">
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              Creating…
            </>
          ) : (
            <>
              Create account
              <ArrowRight className="h-4 w-4" aria-hidden />
            </>
          )}
        </Button>
      </form>

      <p className="mt-6 text-center text-xs text-muted">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-ink underline decoration-accent underline-offset-4">
          Sign in
        </Link>
      </p>
    </div>
  );
}
