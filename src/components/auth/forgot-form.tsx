"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, ArrowRight, KeyRound, Loader2, MailCheck } from "lucide-react";
import { Field, Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const schema = z.object({
  email: z.string().email("Enter a valid email address."),
});

type Values = z.infer<typeof schema>;

export function ForgotForm() {
  const [sentTo, setSentTo] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema) });

  async function onSubmit(values: Values) {
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSentTo(values.email);
  }

  if (sentTo) {
    return (
      <div className="w-full max-w-md rounded-xl border border-line bg-surface p-7 md:p-9">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/15 text-accent-text">
          <MailCheck className="h-5 w-5" aria-hidden />
        </span>
        <h1 className="mt-6 text-2xl font-semibold tracking-[-0.03em]">
          Check your inbox.
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          If an account exists for <span className="text-ink">{sentTo}</span>, a
          reset link is on its way and expires in 30 minutes.
        </p>
        <div className="mt-5 rounded-md border border-line bg-bg/60 p-4 text-xs leading-relaxed text-muted">
          <span className="font-medium text-ink">Demo note:</span> no email is
          actually sent. Use the link below to see the reset screen.
        </div>
        <div className="mt-6 space-y-2">
          <Link
            href="/reset-password?token=demo"
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-pill bg-accent text-sm font-medium text-accent-ink transition-[background-color,transform] hover:bg-accent-strong active:scale-[0.99]"
          >
            Open the reset screen
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link
            href="/login"
            className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-pill text-xs font-medium text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3 w-3" aria-hidden />
            Back to sign in
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md rounded-xl border border-line bg-surface p-7 md:p-9">
      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink">
        <KeyRound className="h-4 w-4" aria-hidden />
      </span>
      <h1 className="mt-6 text-2xl font-semibold tracking-[-0.03em] md:text-3xl">
        Reset your password.
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Enter the email on your account and we&apos;ll send a single-use link.
        Nothing else changes.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-7 space-y-4">
        <Field label="Email" htmlFor="forgot-email" error={errors.email?.message}>
          <Input
            id="forgot-email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            autoFocus
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
          />
        </Field>
        <Button type="submit" variant="accent" size="lg" disabled={isSubmitting} className="w-full">
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              Sending…
            </>
          ) : (
            <>
              Send reset link
              <ArrowRight className="h-4 w-4" aria-hidden />
            </>
          )}
        </Button>
      </form>

      <Link
        href="/login"
        className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-3 w-3" aria-hidden />
        Back to sign in
      </Link>
    </div>
  );
}
