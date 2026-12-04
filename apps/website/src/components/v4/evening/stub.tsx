// Foundation stub for the evening package (PAGE.md 5.4). The evening team replaces this file.
import { Placeholder, Section, WallBand, text } from "../foundation";

export function HowItWorks() {
  return (
    <Section id="how-it-works" labelledBy="how-h" end="band">
      <Placeholder pkg="evening" spec="PAGE.md 5.4: the Breitner band" height={120} />
      <h2 id="how-h" className={text.h2}>
        How a day on site becomes one report by evening.
      </h2>
      <Placeholder pkg="evening" spec="PAGE.md 5.4: steps, sheet K-01 (the stack, tabs, transmittal), doubt lines" height={560} />
      <WallBand id="evening" />
    </Section>
  );
}
