// Foundation stubs for the closing package (PAGE.md 5.7 to 5.10). The closing team replaces this file.
import { Placeholder, Section, WallBand, text } from "../foundation";
import { CrewStage } from "../crew";

export function Pricing() {
  return (
    <Section id="pricing" labelledBy="pricing-h" tone="dark">
      <h2 id="pricing-h" className={text.h2} style={{ color: "#fff" }}>
        What it costs, and how it starts.
      </h2>
      <Placeholder pkg="closing" spec="PAGE.md 5.7: ships only with a number (B3)" height={280} />
    </Section>
  );
}

export function YourData() {
  return (
    <Section id="your-data" labelledBy="data-h">
      <h2 id="data-h" className={text.h2}>
        Your daily site reports stay with your company.
      </h2>
      <Placeholder pkg="closing" spec="PAGE.md 5.8: ledger, Lachaise, the founders" height={480} />
    </Section>
  );
}

export function Questions() {
  return (
    <Section id="questions" labelledBy="questions-h">
      <h2 id="questions-h" className={text.h2}>
        Questions.
      </h2>
      <Placeholder pkg="closing" spec="PAGE.md 5.9: the twelve answers, the not-yet list" height={480} />
    </Section>
  );
}

export function Close() {
  return (
    <Section id="book" labelledBy="book-h" end="band">
      <h2 id="book-h" className={text.h2} style={{ textAlign: "center" }}>
        See it on your own sites.
      </h2>
      <Placeholder pkg="closing" spec="PAGE.md 5.10: the signed note, names, buttons, links" height={240} />
      <CrewStage id="close" members={["planner", "counter", "chaser", "closer"]} height={56} phoneHeight={40} band="close" anchor="right" start="asleep" />
      <WallBand id="close" />
    </Section>
  );
}
