"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function NewsletterForm({ className }: { className?: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "done">("idle");

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setStatus("error");
      return;
    }
    setStatus("done");
  }

  if (status === "done") {
    return (
      <div
        className={cn(
          "flex items-center gap-3 rounded-md border border-accent/30 bg-accent/[0.08] px-4 py-3.5",
          className,
        )}
        role="status"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-accent-ink">
          <Check className="h-4 w-4" aria-hidden />
        </span>
        <div>
          <p className="text-[0.8125rem] font-semibold">You&apos;re on the list.</p>
          <p className="text-xs text-muted">One considered note a month. No noise.</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className={cn("w-full", className)}>
      <label htmlFor="newsletter-email" className="text-xs font-medium text-muted">
        The MONTRA note · monthly
      </label>
      <div className="mt-2 flex flex-col gap-2 sm:flex-row">
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (status === "error") setStatus("idle");
          }}
          placeholder="you@company.com"
          aria-invalid={status === "error"}
          aria-describedby={status === "error" ? "newsletter-error" : undefined}
          className="h-11 min-w-0 flex-1 rounded-md border border-line bg-surface px-3.5 text-sm text-ink placeholder:text-muted transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 aria-[invalid=true]:border-negative"
        />
        <button
          type="submit"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-pill bg-ink px-5 text-sm font-medium text-bg transition-[background-color,transform] hover:bg-ink/90 active:scale-[0.98]"
        >
          Subscribe
          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        </button>
      </div>
      {status === "error" && (
        <p id="newsletter-error" role="alert" className="mt-2 text-xs font-medium text-negative">
          Enter a valid email address.
        </p>
      )}
    </form>
  );
}
