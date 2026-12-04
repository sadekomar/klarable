import type { Metadata } from "next";
import { CrewPlayground } from "@/components/v4/crew/playground";

// The crew playground: every behaviour of CREW-LIFE.md to try by hand. Not indexed, never linked from home.
export const metadata: Metadata = {
  title: { absolute: "Crew playground | Klarable" },
  robots: { index: false, follow: false },
};

export default function CrewPlaygroundPage() {
  return <CrewPlayground />;
}
