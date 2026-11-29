import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import {
  Automation,
  Company,
  Cta,
  Footer,
  How,
  Origin,
  Products,
} from "@/components/sections";

/*
 * One page for the whole company. It answers a buyer's questions in order:
 * what is it (hero), why trust it (built inside real companies), what does it
 * do (products), where is it going (automation), how do we start (how we
 * work), who is behind it (company), and how to talk to us.
 */
export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Origin />
        <Products />
        <Automation />
        <How />
        <Company />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
