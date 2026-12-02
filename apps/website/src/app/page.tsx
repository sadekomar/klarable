import { Hero } from "@/components/home/hero";
import { Facts } from "@/components/home/facts";
import { Inside } from "@/components/home/inside";
import { Owners } from "@/components/home/owners";
import { Day } from "@/components/home/day";
import { Crew } from "@/components/home/crew";
import { Start } from "@/components/home/start";
import { Origin } from "@/components/home/origin";
import { More } from "@/components/home/more";
import { Faq } from "@/components/home/faq";
import { Closing } from "@/components/home/closing";

// Klarable Field first (the product on sale now), Aave-style: what it is with the real app in view, plain facts,
// inside a report, the owner's side, one working day, the crew, how it starts, who's behind it, the other
// products, questions, and a walkthrough to book.
export default function HomePage() {
  return (
    <>
      <Hero />
      <Facts />
      <Inside />
      <Owners />
      <Day />
      <Crew />
      <Start />
      <Origin />
      <More />
      <Faq />
      <Closing />
    </>
  );
}
