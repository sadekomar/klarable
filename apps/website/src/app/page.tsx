import { Hero } from "@/components/home/hero";
import { Crew } from "@/components/home/crew";
import { Day } from "@/components/home/day";
import { Owners } from "@/components/home/owners";
import { Field } from "@/components/home/field";
import { Closing } from "@/components/home/closing";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Crew />
      <Day />
      <Owners />
      <Field />
      <Closing />
    </>
  );
}
