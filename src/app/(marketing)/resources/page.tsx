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
      <section className="res-hero">
        <div aria-hidden className="res-hero__decor">
          <div className="res-hero__grid" />
          <div className="res-hero__glow" />
        </div>
        <div className="shell">
          <div className="res-hero__eyebrow label">
            <span className="res-hero__dot" aria-hidden />
            Resources
          </div>
          <div className="res-hero__head">
            <h1 className="res-hero__title display-lg">
              The library.
            </h1>
            <p className="res-hero__lede">
              Practical guides, templates and recorded conversations. No
              gated ebooks, no twenty-page lead magnets.
            </p>
          </div>
        </div>
      </section>

      <section className="res-library-section">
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
