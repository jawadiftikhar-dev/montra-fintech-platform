import type { Metadata } from "next";
import { resources, resourceCategories, resourceTypes } from "@/data/resources";
import { ResourceLibrary } from "@/components/marketing/resource-library";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Guides, templates, webinars and reports from MONTRA on budgeting, business cashflow, freelancing and financial security.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-10 pt-32 sm:pt-36 lg:pt-40">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="ledger-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black_20%,transparent_75%)]" />
          <div className="absolute -right-32 top-10 h-[26rem] w-[26rem] rounded-full bg-accent/[0.08] blur-[100px]" />
        </div>
        <div className="shell">
          <div className="flex items-center gap-3 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            Resources
          </div>
          <div className="mt-6 grid gap-8 md:grid-cols-12 md:items-end">
            <h1 className="text-display-lg md:col-span-7 md:text-display-xl">
              The library.
            </h1>
            <p className="text-[0.9375rem] leading-relaxed text-muted md:col-span-4 md:col-start-9 md:pb-2">
              Practical guides, templates and recorded conversations. No
              gated ebooks, no twenty-page lead magnets.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="shell">
          <ResourceLibrary
            resources={resources}
            categories={resourceCategories}
            types={resourceTypes}
          />
        </div>
      </section>
    </>
  );
}
