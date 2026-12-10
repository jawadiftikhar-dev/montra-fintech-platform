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
      <div className={cn("newsletter newsletter--done", className)} role="status">
        <span className="newsletter__check">
          <Check size={16} aria-hidden />
        </span>
        <div>
          <p className="newsletter__title">You&apos;re on the list.</p>
          <p className="newsletter__text">One considered note a month. No noise.</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className={cn("newsletter", className)}>
      <label htmlFor="newsletter-email" className="newsletter__label">
        The MONTRA note · monthly
      </label>
      <div className="newsletter__row">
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
          className="input newsletter__input"
        />
        <button type="submit" className="btn btn--primary newsletter__submit">
          Subscribe
          <ArrowRight size={14} aria-hidden />
        </button>
      </div>
      {status === "error" && (
        <p id="newsletter-error" role="alert" className="field__error newsletter__error">
          Enter a valid email address.
        </p>
      )}
    </form>
  );
}
