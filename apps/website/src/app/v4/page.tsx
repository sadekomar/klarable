import type { Metadata } from "next";
import { Hero, RiskStrip, Who } from "@/components/v4/opening";
import { DailySiteReport } from "@/components/v4/report";
import { HowItWorks } from "@/components/v4/evening";
import { Owner, Record } from "@/components/v4/sites";
import { Pricing, Questions, YourData, Close } from "@/components/v4/closing";

// The v4 home page: section order and anchors from STRATEGY.md 6 and PAGE.md 5. The foundation owns this file;
// each section is its package's (PAGE.md 10). The sample date moves every day, so the page is rebuilt hourly.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "Daily site report app for contractors in Egypt | Klarable" },
  description:
    "Klarable Field is a daily site report app for contractors in Egypt. Your site engineers fill it in on their phones. You get one PDF per site every evening.",
  robots: { index: false, follow: false },
};

export default function V4Page() {
  return (
    <>
      <Hero />
      <RiskStrip />
      <Who />
      <DailySiteReport />
      <HowItWorks />
      <Owner />
      <Record />
      <Pricing />
      <YourData />
      <Questions />
      <Close />
    </>
  );
}
