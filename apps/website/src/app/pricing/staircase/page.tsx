import type { Metadata } from "next";
import { PricingPage } from "@/components/pricing/pricing-page";
import { StaircaseCalculator } from "@/components/pricing/calculators";

export const metadata: Metadata = {
  title: { absolute: "Klarable Field pricing: per site, in Egyptian pounds" },
  description: "Klarable Field costs EGP 3,499 per site per month, less per site as you add sites, before 14% VAT. Everyone on the site included. First month free.",
  robots: { index: false }, // review option; the chosen layout lives at /pricing
};

export default function Page() {
  return (
    <PricingPage active="/pricing/staircase">
      <StaircaseCalculator />
    </PricingPage>
  );
}
