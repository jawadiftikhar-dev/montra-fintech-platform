"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Check, CircleCheck, Loader2, LockKeyhole } from "lucide-react";
import { Field } from "@/components/ui/input";
import { PasswordInput } from "./password-input";
import { Button } from "@/components/ui/button";
import { passwordRequirements } from "@/lib/password";

const schema = z
  .object({
    password: z
      .string()
      .min(8, "At least 8 characters.")
      .regex(/[A-Z]/, "Include one uppercase letter.")
      .regex(/\d/, "Include one number."),
    confirm: z.string(),
  })
  .refine((values) => values.password === values.confirm, {
    message: "Passwords do not match.",
    path: ["confirm"],
  });

type Values = z.infer<typeof schema>;

export function ResetForm() {
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { password: "", confirm: "" },
  });

  const password = watch("password") ?? "";

  async function onSubmit() {
    await new Promise((resolve) => setTimeout(resolve, 900));
    setDone(true);
  }

  if (done) {
    return (
      <div className="auth-card">
        <span className="auth-card__icon auth-card__icon--accent">
          <CircleCheck className="auth-card__icon-glyph" aria-hidden />
        </span>
        <h1 className="auth-card__title">
          Password updated.
        </h1>
        <p className="auth-card__text">
          In a real workspace, every other session would be signed out now.
          This demo has no backend, so nothing changed.
        </p>
        <Link
          href="/login"
          className="auth-card__primary auth-card__primary--spaced"
        >
          Back to sign in
          <ArrowRight className="auth-card__arrow" aria-hidden />
        </Link>
      </div>
    );
  }

  return (
    <div className="auth-card">
      <span className="auth-card__icon">
        <LockKeyhole className="auth-card__icon-glyph" aria-hidden />
      </span>
      <h1 className="auth-card__title">
        Choose a new password.
      </h1>
      <p className="auth-card__text">
        This link is single-use. Signing you out everywhere else is automatic.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="auth-card__form">
        <Field label="New password" htmlFor="reset-password" error={errors.password?.message}>
          <PasswordInput
            id="reset-password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            aria-invalid={Boolean(errors.password)}
            {...register("password")}
          />
        </Field>

        <ul className="auth-reqs" aria-live="polite">
          {passwordRequirements.map((requirement) => {
            const met = requirement.test(password);
            return (
              <li
                key={requirement.id}
                className={`auth-reqs__item ${met ? "is-met" : ""}`}
              >
                {met ? (
                  <Check className="auth-reqs__check" aria-hidden />
                ) : (
                  <span className="auth-reqs__dot" aria-hidden />
                )}
                {requirement.label}
              </li>
            );
          })}
        </ul>

        <Field label="Confirm password" htmlFor="reset-confirm" error={errors.confirm?.message}>
          <PasswordInput
            id="reset-confirm"
            autoComplete="new-password"
            placeholder="Repeat it"
            aria-invalid={Boolean(errors.confirm)}
            {...register("confirm")}
          />
        </Field>

        <Button type="submit" variant="accent" size="lg" disabled={isSubmitting} className="btn--block">
          {isSubmitting ? (
            <>
              <Loader2 className="auth-card__spinner" aria-hidden />
              Updating…
            </>
          ) : (
            <>
              Update password
              <ArrowRight className="auth-card__arrow" aria-hidden />
            </>
          )}
        </Button>
      </form>

      <Link
        href="/login"
        className="auth-card__return"
      >
        Cancel and return to sign in
      </Link>
    </div>
  );
}
