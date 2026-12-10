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
      <div className="w-full max-w-md rounded-xl border border-line bg-surface p-7 md:p-9">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-ink">
          <CircleCheck className="h-5 w-5" aria-hidden />
        </span>
        <h1 className="mt-6 text-2xl font-semibold tracking-[-0.03em]">
          Password updated.
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          In a real workspace, every other session would be signed out now.
          This demo has no backend, so nothing changed.
        </p>
        <Link
          href="/login"
          className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-pill bg-accent text-sm font-medium text-accent-ink transition-[background-color,transform] hover:bg-accent-strong active:scale-[0.99]"
        >
          Back to sign in
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md rounded-xl border border-line bg-surface p-7 md:p-9">
      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink">
        <LockKeyhole className="h-4 w-4" aria-hidden />
      </span>
      <h1 className="mt-6 text-2xl font-semibold tracking-[-0.03em] md:text-3xl">
        Choose a new password.
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        This link is single-use. Signing you out everywhere else is automatic.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-7 space-y-4">
        <Field label="New password" htmlFor="reset-password" error={errors.password?.message}>
          <PasswordInput
            id="reset-password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            aria-invalid={Boolean(errors.password)}
            {...register("password")}
          />
        </Field>

        <ul className="grid gap-1.5 sm:grid-cols-2" aria-live="polite">
          {passwordRequirements.map((requirement) => {
            const met = requirement.test(password);
            return (
              <li
                key={requirement.id}
                className={`flex items-center gap-1.5 text-[0.6875rem] ${
                  met ? "text-positive" : "text-muted"
                }`}
              >
                {met ? (
                  <Check className="h-3 w-3" aria-hidden />
                ) : (
                  <span className="h-1 w-1 rounded-full bg-current" aria-hidden />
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

        <Button type="submit" variant="accent" size="lg" disabled={isSubmitting} className="w-full">
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              Updating…
            </>
          ) : (
            <>
              Update password
              <ArrowRight className="h-4 w-4" aria-hidden />
            </>
          )}
        </Button>
      </form>

      <Link
        href="/login"
        className="mt-5 inline-flex text-xs font-medium text-muted transition-colors hover:text-ink"
      >
        Cancel and return to sign in
      </Link>
    </div>
  );
}
