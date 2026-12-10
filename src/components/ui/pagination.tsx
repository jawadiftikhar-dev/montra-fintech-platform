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

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1).filter(
    (value) =>
      value === 1 ||
      value === totalPages ||
      Math.abs(value - page) <= 1,
  );

  return (
    <nav aria-label="Pagination" className={cn("pager", className)}>
      <button
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className="pager__btn"
      >
        <ChevronLeft size={14} aria-hidden />
        Previous
      </button>

      <div className="pager__pages">
        {pages.map((value, index) => {
          const previous = pages[index - 1];
          const gap = previous !== undefined && value - previous > 1;
          return (
            <span key={value} className="cluster" style={{ gap: "0.25rem" }}>
              {gap && <span className="pager__ellipsis">…</span>}
              <button
                type="button"
                aria-current={value === page ? "page" : undefined}
                onClick={() => onPageChange(value)}
                className="pager__page"
              >
                {value}
              </button>
            </span>
          );
        })}
      </div>

      <span className="pager__status">
        {page} / {totalPages}
      </span>

      <button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        className="pager__btn"
      >
        Next
        <ChevronRight size={14} aria-hidden />
      </button>
    </nav>
  );
}
