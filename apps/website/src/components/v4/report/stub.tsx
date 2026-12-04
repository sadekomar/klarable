// Foundation stub for the report package (PAGE.md 5.3, INTERACTIVE.md 4). The report team replaces this file.
import { Placeholder, Section, WallBand, text } from "../foundation";
import { CrewStage } from "../crew";

export function DailySiteReport() {
  return (
    <Section id="daily-site-report" labelledBy="report-h" end="band">
      <h2 id="report-h" className={text.h2}>
        What goes into a daily site report.
      </h2>
      <Placeholder pkg="report" spec="PAGE.md 5.3: field bento, Try it with the day's course, CTA row" height={520} />
      <CrewStage id="report" members={["chaser", "counter", "closer", "planner"]} height={56} phoneHeight={44} band="report" anchor="right" />
      <WallBand id="report" />
    </Section>
  );
}
