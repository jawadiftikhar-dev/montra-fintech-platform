"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Loader2, Play } from "lucide-react";
import { Field, Input } from "@/components/ui/input";
import { PasswordInput } from "./password-input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

const schema = z.object({
  email: z.string().email("Enter a valid email address."),
  password: z.string().min(8, "At least 8 characters."),
  remember: z.boolean().optional(),
});

type Values = z.infer<typeof schema>;

export function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "", remember: true },
  });

  async function onSubmit() {
    await new Promise((resolve) => setTimeout(resolve, 800));
    toast({
      title: "Welcome back, Jordan",
      description: "Demo session started. No real authentication happened.",
    });
    router.push("/dashboard");
  }

  function fillDemo() {
    setValue("email", "demo@montra.finance", { shouldValidate: true });
    setValue("password", "montra-demo", { shouldValidate: true });
  }

  return (
    <div className="auth-form">
      <p className="auth-form__kicker">
        <span className="auth-form__dot" aria-hidden />
        Welcome back
      </p>
      <h1 className="auth-form__title">
        Sign in to MONTRA.
      </h1>
      <p className="auth-form__lede">
        Your accounts, cards and budgets in one clear view.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="auth-form__body">
        <Field label="Email" htmlFor="login-email" error={errors.email?.message}>
          <Input
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
          />
        </Field>
        <Field label="Password" htmlFor="login-password" error={errors.password?.message}>
          <PasswordInput
            id="login-password"
            autoComplete="current-password"
            placeholder="••••••••"
            aria-invalid={Boolean(errors.password)}
            {...register("password")}
          />
        </Field>

        <div className="auth-form__options">
          <label className="checkbox auth-form__remember">
            <input
              type="checkbox"
              className="auth-form__checkbox"
              {...register("remember")}
            />
            Keep me signed in
          </label>
          <Link
            href="/forgot-password"
            className="auth-form__forgot"
          >
            Forgot password?
          </Link>
        </div>

        <Button type="submit" variant="accent" size="lg" disabled={isSubmitting} className="btn--block auth-form__submit">
          {isSubmitting ? (
            <>
              <Loader2 className="auth-form__spinner" aria-hidden />
              Signing in…
            </>
          ) : (
            <>
              Sign in
              <ArrowRight className="auth-form__icon" aria-hidden />
            </>
          )}
        </Button>
      </form>

      <div className="auth-form__divider">
        <span className="auth-form__divider-line" aria-hidden />
        <span className="auth-form__divider-label">or</span>
        <span className="auth-form__divider-line" aria-hidden />
      </div>

      <div className="auth-form__alternates">
        <Button variant="outline" size="md" className="btn--block" onClick={fillDemo}>
          Use demo credentials
        </Button>
        <Button variant="ghost" size="md" className="btn--block auth-form__skip"
          onClick={() => router.push("/dashboard")}
        >
          <Play className="auth-form__play" aria-hidden />
          Skip to the dashboard demo
        </Button>
      </div>

      <p className="auth-form__switch">
        New to MONTRA?{" "}
        <Link href="/signup" className="auth-form__switch-link">
          Create an account
        </Link>
      </p>
    </div>
  );
}
