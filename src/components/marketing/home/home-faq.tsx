import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Accordion } from "@/components/ui/accordion";
import { homeFaqs } from "@/data/site-content";

export function HomeFaq() {
  return (
    <section className="section border-t border-line">
      <div className="shell">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-28">
              <h2 className="text-display-md">
                Questions,
                <br />
                answered.
              </h2>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
                The honest version, including what this product is and is not
                yet.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink"
              >
                <span className="link-underline">Ask us something else</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <Accordion items={homeFaqs} defaultOpen="home-1" />
          </div>
        </div>
      </div>
    </section>
  );
}
