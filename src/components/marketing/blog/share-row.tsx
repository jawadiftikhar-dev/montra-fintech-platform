"use client";

import { useState } from "react";
import { Check, Copy, Linkedin, Twitter } from "lucide-react";
import { site } from "@/lib/site";

export function ShareRow({
  title,
  slug,
}: {
  title: string;
  slug: string;
}) {
  const [copied, setCopied] = useState(false);
  const pageUrl = `${site.url}/blog/${slug}`;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(
        typeof window !== "undefined" ? window.location.href : pageUrl,
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-y border-line py-3.5">
      <p className="text-[0.6875rem] uppercase tracking-[0.14em] text-muted">
        Share this note
      </p>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={copyLink}
          className="inline-flex h-8 items-center gap-1.5 rounded-pill border border-line px-3 text-[0.6875rem] font-medium text-ink transition-colors hover:bg-raised"
        >
          {copied ? <Check className="h-3 w-3 text-positive" aria-hidden /> : <Copy className="h-3 w-3" aria-hidden />}
          {copied ? "Copied" : "Copy link"}
        </button>
        <a
          href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(pageUrl)}`}
          target="_blank"
          rel="noreferrer noopener"
          aria-label="Share on X"
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted transition-colors hover:bg-raised hover:text-ink"
        >
          <Twitter className="h-3 w-3" aria-hidden />
        </a>
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`}
          target="_blank"
          rel="noreferrer noopener"
          aria-label="Share on LinkedIn"
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted transition-colors hover:bg-raised hover:text-ink"
        >
          <Linkedin className="h-3 w-3" aria-hidden />
        </a>
      </div>
    </div>
  );
}
