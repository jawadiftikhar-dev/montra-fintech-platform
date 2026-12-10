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
    <div className="w-full max-w-sm">
      <p className="flex items-center gap-2 text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
        Welcome back
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em] md:text-4xl">
        Sign in to MONTRA.
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Your accounts, cards and budgets in one clear view.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-7 space-y-4">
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

        <div className="flex items-center justify-between gap-3">
          <label className="flex cursor-pointer items-center gap-2 text-xs text-muted">
            <input
              type="checkbox"
              className="h-3.5 w-3.5 rounded-xs border-line accent-accent"
              {...register("remember")}
            />
            Keep me signed in
          </label>
          <Link
            href="/forgot-password"
            className="text-xs font-medium text-ink underline decoration-accent underline-offset-4"
          >
            Forgot password?
          </Link>
        </div>

        <Button type="submit" variant="accent" size="lg" disabled={isSubmitting} className="w-full">
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              Signing in…
            </>
          ) : (
            <>
              Sign in
              <ArrowRight className="h-4 w-4" aria-hidden />
            </>
          )}
        </Button>
      </form>

      <div className="my-5 flex items-center gap-3">
        <span className="h-px flex-1 bg-line" aria-hidden />
        <span className="text-[0.5625rem] uppercase tracking-[0.16em] text-muted">or</span>
        <span className="h-px flex-1 bg-line" aria-hidden />
      </div>

      <div className="space-y-2">
        <Button variant="outline" size="md" className="w-full" onClick={fillDemo}>
          Use demo credentials
        </Button>
        <Button variant="ghost" size="md" className="w-full text-muted"
          onClick={() => router.push("/dashboard")}
        >
          <Play className="h-3.5 w-3.5" aria-hidden />
          Skip to the dashboard demo
        </Button>
      </div>

      <p className="mt-6 text-center text-xs text-muted">
        New to MONTRA?{" "}
        <Link href="/signup" className="font-medium text-ink underline decoration-accent underline-offset-4">
          Create an account
        </Link>
      </p>
    </div>
  );
}
