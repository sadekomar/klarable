import { Hero } from "@/components/home/hero";
import { Products } from "@/components/home/products";
import { Day } from "@/components/home/day";
import { Owners } from "@/components/home/owners";
import { Crew } from "@/components/home/crew";
import { Origin } from "@/components/home/origin";
import { Faq } from "@/components/home/faq";
import { Closing } from "@/components/home/closing";

// Order (from the content review): what it is, the products, one working day ending in the owner's view,
// the crew he just saw, who is behind it, his questions, and a person to talk to.
export default function HomePage() {
  return (
    <>
      <Hero />
      <Products />
      <Day />
      <Owners />
      <Crew />
      <Origin />
      <Faq />
      <Closing />
    </>
  );
}
