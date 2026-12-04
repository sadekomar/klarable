// The opening's words, from COPY.md 1.4 (hero, risk strip) and 4 (Who it's for). Only lines that are true today
// ship; each conditional line says what makes it true. No new copy.
import { EMAIL, PRICING_SHIPS } from "../foundation";

export const HERO = {
  h1: "Your site engineers send the daily report. You read it by evening.",
  sub: "Klarable Field is a daily site report app for construction and contracting companies. Your site engineers fill it in on their phones: manpower, equipment, work done, delays and photos. You get one PDF per site, with the engineer's name and send time on it.",
  // COPY.md 1.4 links /sample, an HTML page that does not exist yet. Until it does, the link goes to the sample
  // report's pages in How it works (sheet K-01), which is the same report.
  sample: { label: "See a sample daily report", href: "#how-it-works" },
  // The status line ships only its true parts. "Available in Egypt now", "Arabic and English" and the price wait for
  // their CONFIRMs (on sale, B7, B3). COPY.md's fallback, "Free sample report, no email needed", waits for /sample:
  // while the link only scrolls to the report in How it works, "no email needed" promises a download that is not
  // there. Until then the risk strip's line stands in the status line's place (risk-strip.tsx).
  method: "Sample company and invented data.",
} as const;

// COPY.md 1.4: the full line needs the price per site (B3) and export confirmed; "Nobody pays per person." needs the
// price per site. Without B3 it is "Start with one site."
export const RISK = PRICING_SHIPS ? "Start with one site. Nobody pays per person." : "Start with one site.";

export type TradeName = "General contracting" | "MEP" | "Aluminium and facades" | "Finishing" | "Steel structures";

export const WHO = {
  h2: "Made for contractors with more than one site.",
  // O12: add "[2 to 20] sites" when Mohammed confirms a band.
  lead: "Klarable Field is for contractors and subcontractors in Egypt with work on two or more sites, and for the technical office that keeps their records.",
  // "inspection requests" joins MEP only once the inspections row exists in the report.
  trades: [
    { name: "General contracting", line: "blockwork, pours, cranes" },
    { name: "MEP", line: "pipework and ductwork done, pressure tests" },
    { name: "Aluminium and facades", line: "panels installed by elevation and floor, brackets, sealant, access" },
    { name: "Finishing", line: "plaster, tiles" },
    { name: "Steel structures", line: "erection, bolting" },
  ] satisfies { name: TradeName; line: string }[],
  notFor: "One site, and you are there every day? A notebook may be enough.",
  // " We start there in [month]." only when a founder sets a month; "WhatsApp us" once B4 is staffed.
  egypt: {
    before: "Klarable Field is for contractors in Egypt today. We are not selling in Saudi Arabia or the UAE yet. ",
    link: "Tell us your city",
    after: " and we will write when we do.",
    href: `mailto:${EMAIL}?subject=Klarable%20Field%20outside%20Egypt`,
  },
} as const;
