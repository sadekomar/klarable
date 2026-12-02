import { Hero } from "@/components/home/hero";
import { Crew } from "@/components/home/crew";
import { Day } from "@/components/home/day";
import { Owners } from "@/components/home/owners";
import { Products } from "@/components/home/products";
import { Closing } from "@/components/home/closing";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Products />
      <Crew />
      <Day />
      <Owners />
      <Closing />
    </>
  );
}
