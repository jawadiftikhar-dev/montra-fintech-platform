"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ErrorState } from "@/components/ui/states";
import { buttonStyles } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="app-error">
      <div className="app-error__inner">
        <p className="app-error__eyebrow">MONTRA · Something broke</p>
        <div className="app-error__card">
          <ErrorState
            title="This view could not load"
            description="Something failed while rendering. Your demo data was not changed. Try again, or head back to a known page."
            onRetry={reset}
          />
          <div className="app-error__actions">
            <Link href="/" className={buttonStyles({ variant: "outline", size: "sm" })}>
              Back home
            </Link>
            <Link href="/dashboard" className={buttonStyles({ variant: "accent", size: "sm" })}>
              Open dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
