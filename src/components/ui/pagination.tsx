"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Pagination({
  page,
  totalPages,
  onPageChange,
  className,
}: {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1,
  );

  return (
    <nav
      aria-label="Pagination"
      className={cn("flex items-center justify-between gap-3", className)}
    >
      <button
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className="inline-flex h-9 items-center gap-1.5 rounded-pill border border-line px-3.5 text-xs font-medium text-ink transition-colors hover:bg-raised disabled:pointer-events-none disabled:opacity-40"
      >
        <ChevronLeft className="h-3.5 w-3.5" aria-hidden />
        Previous
      </button>

      <div className="hidden items-center gap-1 sm:flex">
        {pages.map((p, index) => {
          const previous = pages[index - 1];
          const gap = previous !== undefined && p - previous > 1;
          return (
            <span key={p} className="flex items-center gap-1">
              {gap && <span className="px-1 text-xs text-muted">…</span>}
              <button
                type="button"
                aria-current={p === page ? "page" : undefined}
                onClick={() => onPageChange(p)}
                className={cn(
                  "h-9 min-w-9 rounded-full px-2 text-xs font-semibold tabular transition-colors",
                  p === page
                    ? "bg-ink text-bg"
                    : "text-muted hover:bg-raised hover:text-ink",
                )}
              >
                {p}
              </button>
            </span>
          );
        })}
      </div>

      <span className="text-xs tabular text-muted sm:hidden">
        {page} / {totalPages}
      </span>

      <button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        className="inline-flex h-9 items-center gap-1.5 rounded-pill border border-line px-3.5 text-xs font-medium text-ink transition-colors hover:bg-raised disabled:pointer-events-none disabled:opacity-40"
      >
        Next
        <ChevronRight className="h-3.5 w-3.5" aria-hidden />
      </button>
    </nav>
  );
}
