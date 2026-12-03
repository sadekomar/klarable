import { Hero } from "@/components/v2/hero";
import { Day } from "@/components/v2/day";
import { Owner } from "@/components/v2/owner";
import { Pdf } from "@/components/v2/pdf";
import { Try } from "@/components/v2/try";
import { Details, Founders, Finale, StartAndQuestions } from "@/components/v2/rest";

// Klarable Field, v2: one working day on one site, told by the crew, ending with the report on the owner's
// phone by evening. Spec: the v2 research workflow (scratchpad v2-all.json), adapted to crew v3.
export default function HomePage() {
  return (
    <>
      <Hero />
      <Owner />
      <Try />
      <Pdf />
      <Day />
      <Details />
      <Founders />
      <StartAndQuestions />
      <Finale />
    </>
  );
}
