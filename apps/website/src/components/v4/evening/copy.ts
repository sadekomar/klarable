// The words of How it works, from COPY.md 6, with the cuts PAGE.md 9 forces. Lines that wait on a product fact
// (COPY.md's CONFIRM brackets) are behind FACTS below: each ships only when Omar marks it true, and until then its
// fallback ships, never half a line. Times and counts come from the sample day, so the steps, the PDF and the
// ruler agree (STRATEGY.md 5.1).
import { hhmm, sampleDay } from "../foundation";

/** Product facts the steps and doubt lines wait on. Flip one to true only when it is true end to end. */
export const FACTS = {
  /** B5: the engineer opens the report from a browser link. */
  browserLink: false,
  /** Yesterday's manpower and equipment are copied into today's report. */
  copyYesterday: false,
  /** The engineer can send after leaving site. */
  sendAfterLeaving: false,
  /** The PDF can go out by WhatsApp as well as email. */
  whatsapp: false,
  /** A PM can check the report before the owner gets it. */
  pmReview: false,
  /** The technical office can pull any day for the monthly report. */
  findAnyDay: false,
  /** O6, written policy: Klarable Field does not follow anyone's location. */
  noLocation: false,
  /** Each evening the site's PDF can also go to its WhatsApp group. */
  whatsappGroup: false,
  /** A main contractor or consultant can be given the site and gets each report. */
  sharing: false,
  /** O9: the report is in the consultant's format, so it replaces the one the engineer sends now. */
  consultantFormat: false,
} as const;

const { dayTimes, engineer, onSite, siteShort, sentAt } = sampleDay;
const at = (label: (typeof dayTimes)[number]["label"]) => hhmm(dayTimes.find((d) => d.label === label)!.at);
const add = (on: boolean, line: string) => (on ? ` ${line}` : "");

export const H2 = "How a day on site becomes one report by evening.";
export const LEAD =
  "With Klarable Field, your site engineer writes things down as they happen and sends one report before the shift ends.";
export const FOUNDERS = "We built it around the site engineer's day, so your office gets a report it can use as it is.";

export type Step = {
  /** Mono, in the time column: the step's clock time, or the part of the day. */
  time: string;
  /** The ruler tick name (COPY.md 6): the summary of the step on phones. */
  tick: string;
  text: string;
  /** The handwritten "sent from site" sits beside this step. */
  note?: true;
  /** The ruler's label on phones, when the time is too long for a tick (one baseline for all seven). */
  short?: string;
  /** The stack page (0 to 2) that holds what this step produced, and the PdfPage data-row names to mark there. */
  page: 0 | 1 | 2;
  mark: string;
  /** Rows on another page this step also wrote: pointing at them lights the step too ("0:delays"). */
  also?: string;
};

export const STEPS: readonly Step[] = [
  {
    time: at("Report opened"),
    tick: "Report opened",
    page: 0, mark: "site",
    text:
      `${engineer} opens today's report for ${siteShort} on his own phone.` +
      add(FACTS.browserLink, "From a link, nothing to install.") +
      add(FACTS.copyYesterday, "Yesterday's manpower and equipment are already filled in."),
  },
  {
    time: at("People and equipment"),
    tick: "People and equipment",
    page: 0, mark: "manpower equipment",
    text: `People and equipment go in: ${onSite} on site, by trade, and the tower crane.`,
  },
  {
    time: at("Crane stopped"),
    tick: "Crane stopped",
    page: 1, mark: "timeline", also: "0:delays",
    text: `Wind stops the crane. He adds it with a photo, then or later in the day. At ${at("Crane working")} the crane is working again.`,
  },
  {
    time: at("Test failed"),
    tick: "Test failed",
    page: 0, mark: "delays",
    text: "The MEP subcontractor's pressure test on the level 3 riser fails. He notes it with a photo.",
  },
  {
    time: sentAt,
    tick: "Sent",
    page: 0, mark: "seal foot",
    text: "He sends it from site." + add(FACTS.sendAfterLeaving, "Or later, from home.") + " His name and the send time are on it.",
    note: true,
  },
  {
    time: "Evening",
    tick: "Read by you",
    page: 0, mark: "head",
    text:
      `By evening, you have one PDF per site. You choose who else gets it, by email${FACTS.whatsapp ? " or WhatsApp" : ""}.` +
      add(FACTS.pmReview, "Your PM can check it first."),
  },
  {
    time: "Month end",
    short: "Month",
    tick: "Used by the office",
    page: 2, mark: "sign",
    text: FACTS.findAnyDay
      ? "At month end, your technical office pulls any day for the monthly report."
      : "Every report is kept by site and date.",
  },
];

/** For the site engineer: ships only when both of its facts are true (COPY.md 6). */
export const ENGINEER_LINE =
  FACTS.copyYesterday && FACTS.consultantFormat
    ? "One report a day, in your consultant's format, with yesterday's numbers already in. It replaces the one you send now. Send it and go home."
    : null;

/** The three doubt lines, each only when true; the first falls back to its first sentence. */
export const DOUBTS: readonly string[] = [
  "Klarable Field records who sent the report, when, and the photos." +
    add(FACTS.noLocation, "It does not follow anyone's location."),
  "Keep WhatsApp for talking. Every report is saved to your company's account, not left on one phone." +
    add(FACTS.whatsappGroup, "Each evening, the site's PDF can also go to its WhatsApp group."),
  ...(FACTS.sharing
    ? ["Working under a main contractor or a consultant? Share the site with them, and they get each report when it is sent."]
    : []),
];

/** The readers diagram, drawn as pick 5's transmittal slip (PAGE.md 9.5), with COPY.md's labels. */
export const READERS: readonly { who: string; what: string; tick: Step["tick"]; gate?: true; later?: true }[] = [
  { who: "Site engineer", what: "sends it", tick: "Sent" },
  ...(FACTS.pmReview ? [{ who: "PM", what: "checks it first, and the PDF says who checked", tick: "Read by you", gate: true as const }] : []),
  {
    who: "You",
    what: FACTS.sharing
      ? "read it by evening, and so do the consultant and main contractor if you share the site"
      : "read it by evening",
    tick: "Read by you",
  },
  { who: "Technical office", what: "at month end", tick: "Used by the office", later: true },
];

/** On phones, beside the ruler, until the visitor taps a tick (COPY.md 6). */
export const RULER_HINT = "Tap a time.";

/** The stack's three pages, as the tabs name them (pick 5); the short names are for phones. */

export const PAGES = [
  { name: "Summary", short: "Summary" },
  { name: "Work and delays", short: "Work" },
  { name: "Photos and tomorrow", short: "Photos" },
] as const;
