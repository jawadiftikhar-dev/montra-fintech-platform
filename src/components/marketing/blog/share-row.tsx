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
    <div className="post-share">
      <p className="post-share__label">
        Share this note
      </p>
      <div className="post-share__actions">
        <button
          type="button"
          onClick={copyLink}
          className="post-share__copy"
        >
          {copied ? <Check className="post-share__icon post-share__icon--success" aria-hidden /> : <Copy className="post-share__icon" aria-hidden />}
          {copied ? "Copied" : "Copy link"}
        </button>
        <a
          href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(pageUrl)}`}
          target="_blank"
          rel="noreferrer noopener"
          aria-label="Share on X"
          className="post-share__social"
        >
          <Twitter className="post-share__social-icon" aria-hidden />
        </a>
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`}
          target="_blank"
          rel="noreferrer noopener"
          aria-label="Share on LinkedIn"
          className="post-share__social"
        >
          <Linkedin className="post-share__social-icon" aria-hidden />
        </a>
      </div>
    </div>
  );
}
