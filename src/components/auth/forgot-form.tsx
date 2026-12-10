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
      <div className="auth-card">
        <span className="auth-card__icon auth-card__icon--accent">
          <MailCheck className="auth-card__icon-glyph" aria-hidden />
        </span>
        <h1 className="auth-card__title">
          Check your inbox.
        </h1>
        <p className="auth-card__text">
          If an account exists for <span className="auth-card__strong">{sentTo}</span>, a
          reset link is on its way and expires in 30 minutes.
        </p>
        <div className="auth-card__note">
          <span className="auth-card__note-label">Demo note:</span> no email is
          actually sent. Use the link below to see the reset screen.
        </div>
        <div className="auth-card__actions">
          <Link
            href="/reset-password?token=demo"
            className="auth-card__primary"
          >
            Open the reset screen
            <ArrowRight className="auth-card__arrow" aria-hidden />
          </Link>
          <Link
            href="/login"
            className="auth-card__back"
          >
            <ArrowLeft className="auth-card__back-icon" aria-hidden />
            Back to sign in
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-card">
      <span className="auth-card__icon">
        <KeyRound className="auth-card__icon-glyph" aria-hidden />
      </span>
      <h1 className="auth-card__title">
        Reset your password.
      </h1>
      <p className="auth-card__text">
        Enter the email on your account and we&apos;ll send a single-use link.
        Nothing else changes.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="auth-card__form">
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
        <Button type="submit" variant="accent" size="lg" disabled={isSubmitting} className="btn--block">
          {isSubmitting ? (
            <>
              <Loader2 className="auth-card__spinner" aria-hidden />
              Sending…
            </>
          ) : (
            <>
              Send reset link
              <ArrowRight className="auth-card__arrow" aria-hidden />
            </>
          )}
        </Button>
      </form>

      <Link
        href="/login"
        className="auth-card__return"
      >
        <ArrowLeft className="auth-card__return-icon" aria-hidden />
        Back to sign in
      </Link>
    </div>
  );
}
