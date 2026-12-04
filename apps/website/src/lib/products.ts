// The three products, one page each (/field, /crm, /office). Names match the brand's lockups
// (brand/handoff/logo/product). Everything here is COPY: draft, adapted from the first landing-page draft's
// product lines; check every feature claim against what each app does.
import type { IconName } from "@/components/brand/Icon";
import type { CrewColour, Expression } from "@/components/crew/live-block";

export type ProductSlug = "field" | "crm" | "office";

export type Product = {
  slug: ProductSlug;
  name: string;
  /** What it is, in three words, for links and cards. */
  short: string;
  /** The page headline. */
  headline: string;
  summary: string;
  who: string;
  features: { icon: IconName; title: string; text: string }[];
  crew: { expression: Expression; colour: CrewColour; caption: string };
  /** One section that shows how the product works, beyond the feature list. */
  deep: { heading: string; body: string; steps?: { title: string; text: string }[] };
  /** How it connects to the rest, specific to this product. */
  together: string;
};

export const PRODUCTS: Product[] = [
  {
    slug: "field",
    name: "Klarable Field",
    short: "Daily site reports",
    headline: "The daily site report, sent before anyone leaves site.",
    summary:
      "Your site engineers fill in the day on their phone: people on site, works done, deliveries, photos and delays. You read it the same evening.",
    who: "For site engineers who write the report, and owners and project managers who read it.",
    features: [
      { icon: "offline", title: "Works without signal", text: "Fill it in on the slab or in the basement. It sends when the phone is back online." },
      { icon: "photo", title: "Photos with time and place", text: "Every photo keeps when and where it was taken." },
      { icon: "crew", title: "Manpower by trade", text: "Who was on site, by trade, every working day." },
      { icon: "delivery", title: "Deliveries and materials", text: "What arrived, how much, and for which part of the job." },
      { icon: "issue", title: "Delays and issues", text: "What stopped work, written down the day it happened." },
      { icon: "send", title: "Sent before they leave", text: "One tap, and the owner and the office have it." },
    ],
    crew: { expression: "done", colour: "closer", caption: "Sent, 5:42 pm. The day is on the record." },
    deep: {
      heading: "Any day, kept and easy to find.",
      body: "When a client or a consultant asks what happened on the 12th, open the 12th. Who was on site, what arrived and what stopped work, with the photos.", // CONFIRM earlier days open by date
    },
    together: "Sample data: Tower B was won in Klarable CRM, its drawings are in Klarable Office, and its site engineer reports it in Klarable Field.",
  },
  {
    slug: "crm",
    name: "Klarable CRM",
    short: "Sales and quotes",
    headline: "Every enquiry and quote stays with the company.",
    summary:
      "Clients, consultants, RFQs, cost sheets and quotes in one list. When a salesperson leaves, the history stays.",
    who: "For owners and sales teams at contracting and trading companies.",
    features: [
      { icon: "site", title: "Companies and people", text: "Every client, consultant and contact, with their history." },
      { icon: "checklist", title: "RFQs into quotes", text: "Requests and cost sheets that turn into quotes." },
      { icon: "time", title: "Follow-ups that happen", text: "Reminders go to the person who owns the deal." },
      { icon: "day", title: "Meetings on the record", text: "What was said, and what was agreed, after every visit." },
      { icon: "works", title: "A pipeline you can trust", text: "What's quoted, what's waiting and what's won, every Sunday morning." },
      { icon: "send", title: "Quotes out the door", text: "Send the quote and see where it stands." },
    ],
    crew: { expression: "focused", colour: "chaser", caption: "Chasing the quote that hasn't had a reply." },
    deep: {
      heading: "From RFQ to quote.",
      body: "The RFQ comes in by WhatsApp, phone or email. It becomes a cost sheet, then a quote, on the same deal.", // CONFIRM the steps match the app
      steps: [
        { title: "The RFQ comes in.", text: "It goes on a deal with the client, the consultant and a due date." },
        { title: "The cost sheet.", text: "Quantities and prices, worked out on the deal." },
        { title: "The quote.", text: "Sent from the deal. Every follow-up has an owner and a next date." },
      ],
    },
    together: "Sample data: when Tower B was won here, the project, the client and the team carried on into Klarable Office and Klarable Field.",
  },
  {
    slug: "office",
    name: "Klarable Office",
    short: "Technical office",
    headline: "Build from the approved revision.",
    summary:
      "The shop drawing register for each project: every drawing, its revision and where it stands with the consultant. Takeoffs and work orders come from the approved revision.",
    who: "For technical office engineers, and the project managers who depend on them.",
    features: [
      { icon: "daily-report", title: "Drawing register", text: "Every shop drawing, its revision and where it stands with the consultant." },
      { icon: "sign-off", title: "Approvals tracked", text: "Approved, with the consultant, or revise and resubmit, at a glance." },
      { icon: "materials", title: "Takeoffs from the approved revision", text: "Quantities come from the drawing that's actually approved." },
      { icon: "delivery", title: "Work orders", text: "Released to the factory or the site from the right revision." },
      { icon: "issue", title: "Nothing built from an old drawing", text: "Superseded revisions are marked everywhere they appear." },
      { icon: "checklist", title: "Submittals", text: "Material submittals with their status and comments." },
    ],
    crew: { expression: "thinking", colour: "counter", caption: "Counting from the approved revision only." },
    deep: {
      heading: "Old revisions are marked superseded.",
      body: "When rev E is approved, rev D is marked superseded wherever it appears: in the register, in takeoffs and on work orders. Work orders go out with their revision on them.", // CONFIRM
    },
    together: "Sample data: Office block, Obour was won in Klarable CRM and is in the technical office now. When work starts, its site engineer reports it in Klarable Field.",
  },
];

export const product = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
