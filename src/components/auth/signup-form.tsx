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
      <div className="auth-form auth-success">
        <span className="auth-success__icon">
          <Check className="auth-success__icon-glyph" aria-hidden />
        </span>
        <h1 className="auth-success__title">
          Your workspace is ready.
        </h1>
        <p className="auth-success__text">
          Welcome, {done.name.split(" ")[0]}. This is a demo workspace, so
          nothing was actually created and no email was sent to{" "}
          <span className="auth-success__email">{done.email}</span>.
        </p>
        <div className="auth-success__actions">
          <Link
            href="/dashboard"
            className="auth-success__primary"
          >
            Enter the dashboard
            <ArrowRight className="auth-success__arrow" aria-hidden />
          </Link>
          <Link
            href="/pricing"
            className="auth-success__secondary"
          >
            Compare plans first
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-form">
      <p className="auth-form__kicker">
        <span className="auth-form__dot" aria-hidden />
        Get started
      </p>
      <h1 className="auth-form__title">
        Open your account.
      </h1>
      <p className="auth-form__lede">
        Free plan, no card required. Upgrade only if it earns it.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="auth-form__body">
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
          <div aria-live="polite" className="auth-strength">
            <div className="auth-strength__bars">
              {[0, 1, 2, 3].map((index) => (
                <span
                  key={index}
                  className={
                    index < score
                      ? score <= 1
                        ? "auth-strength__bar auth-strength__bar--weak"
                        : score === 2
                          ? "auth-strength__bar auth-strength__bar--fair"
                          : score === 3
                            ? "auth-strength__bar auth-strength__bar--good"
                            : "auth-strength__bar auth-strength__bar--strong"
                      : "auth-strength__bar"
                  }
                />
              ))}
            </div>
            <p className="auth-strength__label">
              Password strength: {strengthLabels[score]}
            </p>
          </div>
        )}

        <div>
          <label className="auth-form__terms">
            <input
              type="checkbox"
              className="auth-form__terms-check"
              aria-invalid={Boolean(errors.terms)}
              {...register("terms")}
            />
            <span>
              I agree to the{" "}
              <Link href="/security#terms" className="auth-form__legal-link">
                terms
              </Link>{" "}
              and{" "}
              <Link href="/security#privacy" className="auth-form__legal-link">
                privacy policy
              </Link>
              .
            </span>
          </label>
          {errors.terms && (
            <p role="alert" className="auth-form__terms-error">
              {errors.terms.message}
            </p>
          )}
        </div>

        <Button type="submit" variant="accent" size="lg" disabled={isSubmitting} className="btn--block auth-form__submit">
          {isSubmitting ? (
            <>
              <Loader2 className="auth-form__spinner" aria-hidden />
              Creating…
            </>
          ) : (
            <>
              Create account
              <ArrowRight className="auth-form__icon" aria-hidden />
            </>
          )}
        </Button>
      </form>

      <p className="auth-form__switch">
        Already have an account?{" "}
        <Link href="/login" className="auth-form__switch-link">
          Sign in
        </Link>
      </p>
    </div>
  );
}
