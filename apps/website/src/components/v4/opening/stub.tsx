// Foundation stubs for the opening package (PAGE.md 5.1 and 5.2). The opening team replaces this file.
import { Placeholder, Section, WallBand, text } from "../foundation";
import { CrewStage } from "../crew";

export function Hero() {
  return (
    <Section id="top" labelledBy="hero-h" end="band">
      <div style={{ paddingTop: 64 }}>
        <h1 id="hero-h" className={text.h1}>
          Your site engineers send the daily report. You read it by evening.
        </h1>
        <p className={text.lead} style={{ marginTop: 20 }}>
          Klarable Field is a daily site report app for construction and contracting companies. Your site engineers fill it in on their phones:
          manpower, equipment, work done, delays and photos. You get one PDF per site, with the engineer&apos;s name and send time on it.
        </p>
        <Placeholder pkg="opening" spec="PAGE.md 5.1: actions, status line, PdfPage 1 on the band" height={200} />
      </div>
      <CrewStage id="hero" members={["planner", "counter", "chaser", "closer"]} phoneMembers={["closer"]} height={52} phoneHeight={44} band="hero" anchor="left" quietMs={6000} />
      <WallBand id="hero" />
    </Section>
  );
}

export function RiskStrip() {
  return (
    <div style={{ maxWidth: "calc(var(--container) + 2 * var(--gutter))", margin: "0 auto", padding: "24px var(--gutter)" }}>
      <p className={text.body}>Start with one site.</p>
    </div>
  );
}

export function Who() {
  return (
    <Section id="who-its-for" labelledBy="who-h" end="band">
      <h2 id="who-h" className={text.h2}>
        Made for contractors with more than one site.
      </h2>
      <Placeholder pkg="opening" spec="PAGE.md 5.2: lead, Heliopolis bento, trades, Egypt line" height={360} />
      <WallBand id="who" />
    </Section>
  );
}
