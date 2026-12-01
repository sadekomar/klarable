import { Hero } from "@/components/home/hero";
import { Record } from "@/components/home/record";
import { Owners } from "@/components/home/owners";
import { Field } from "@/components/home/field";
import { How } from "@/components/home/how";
import { Closing } from "@/components/home/closing";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Record />
      <Owners />
      <Field />
      <How />
      <Closing />
    </>
  );
}
