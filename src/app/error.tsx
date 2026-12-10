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
    <div className="flex min-h-dvh items-center justify-center bg-bg px-4 py-16">
      <div className="w-full max-w-lg">
        <p className="mb-4 text-center text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-muted">
          MONTRA · Something broke
        </p>
        <div className="rounded-xl border border-line bg-surface p-5">
          <ErrorState
            title="This view could not load"
            description="Something failed while rendering. Your demo data was not changed. Try again, or head back to a known page."
            onRetry={reset}
          />
          <div className="mt-4 flex justify-center gap-2">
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
