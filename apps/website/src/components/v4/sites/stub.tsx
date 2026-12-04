// Foundation stubs for the sites package (PAGE.md 5.5 and 5.6). The sites team replaces this file.
import { Placeholder, Section, WallBand, text } from "../foundation";
import { CrewStage } from "../crew";

export function Owner() {
  return (
    <Section id="owner" labelledBy="owner-h" end="band">
      <h2 id="owner-h" className={text.h2}>
        See which sites have sent today&apos;s report. Before anyone asks.
      </h2>
      <Placeholder pkg="sites" spec="PAGE.md 5.5: owner panel, key plan K-02, Remind" height={480} />
      <CrewStage id="owner" members={["chaser"]} height={48} phoneHeight={44} band="owner" anchor="left" />
      <WallBand id="owner" />
    </Section>
  );
}

export function Record() {
  return (
    <Section id="record" labelledBy="record-h">
      <h2 id="record-h" className={text.h2}>
        Every daily site report, kept by site and date.
      </h2>
      <Placeholder pkg="sites" spec="PAGE.md 5.6: three photographs, the 2026 card, the month wall" height={520} />
    </Section>
  );
}
