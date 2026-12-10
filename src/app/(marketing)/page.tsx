import type { Metadata } from "next";
import { Hero } from "@/components/marketing/home/hero";
import { CapabilityRail } from "@/components/marketing/home/capability-rail";
import { FeatureBento } from "@/components/marketing/home/feature-bento";
import { ProductShowcase } from "@/components/marketing/home/product-showcase";
import { StudioBand } from "@/components/marketing/home/studio-band";
import { SecurityBand } from "@/components/marketing/home/security-band";
import { Testimonials } from "@/components/marketing/home/testimonials";
import { PricingPreview } from "@/components/marketing/home/pricing-preview";
import { HomeFaq } from "@/components/marketing/home/home-faq";
import { FinalCta } from "@/components/marketing/home/final-cta";

export const metadata: Metadata = {
  title: { absolute: "MONTRA · Free Fintech Dashboard & Banking Website Template" },
  description:
    "Download a free, open-source fintech dashboard and digital banking website template built with Next.js, TypeScript and Tailwind CSS. Explore accounts, cards, budgets, payments and analytics in a live demo.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <CapabilityRail />
      <FeatureBento />
      <ProductShowcase />
      <StudioBand />
      <SecurityBand />
      <Testimonials />
      <PricingPreview />
      <HomeFaq />
      <FinalCta />
    </>
  );
}
