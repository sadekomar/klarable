// The three products, one page each (/field, /crm, /office). Names match the brand's lockups
// (brand/handoff/logo/product). Everything here is COPY: draft, adapted from the first landing-page draft's
// product lines; check every feature claim against what each app does.
import type { IconName } from "@/components/brand/Icon";
import type { Expression } from "@/components/crew/live-block";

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
  crew: { expression: Expression; caption: string };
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
    crew: { expression: "done", caption: "Sent, 5:42 pm. The day is on the record." },
  },
  {
    slug: "crm",
    name: "Klarable CRM",
    short: "Sales and quotes",
    headline: "Every opportunity, from the first inquiry to the signed quote.",
    summary:
      "Companies, people, meetings, RFQs and quotes in one place, so nothing waits on someone's memory or a lost WhatsApp message.",
    who: "For owners and sales teams at contracting and trading companies.",
    features: [
      { icon: "site", title: "Companies and people", text: "Every client, consultant and contact, with their history." },
      { icon: "checklist", title: "RFQs into quotes", text: "Requests and cost sheets that turn into quotes." },
      { icon: "time", title: "Follow-ups that happen", text: "Reminders go to the person who owns the deal." },
      { icon: "day", title: "Meetings on the record", text: "What was said, and what was agreed, after every visit." },
      { icon: "works", title: "A pipeline you can trust", text: "What's quoted, what's waiting and what's won, every Sunday morning." },
      { icon: "send", title: "Quotes out the door", text: "Send the quote and see where it stands." },
    ],
    crew: { expression: "focused", caption: "Chasing the quote that hasn't had a reply." },
  },
  {
    slug: "office",
    name: "Klarable Office",
    short: "Technical office",
    headline: "A technical office where drawings, materials and the site agree.",
    summary:
      "Shop drawings with their revisions and consultant status, takeoffs from the approved revision, and work orders that never use a superseded drawing.",
    who: "For technical office engineers, and the project managers who depend on them.",
    features: [
      { icon: "daily-report", title: "Drawing register", text: "Every shop drawing, its revision and where it stands with the consultant." },
      { icon: "sign-off", title: "Approvals tracked", text: "Approved, with the consultant, or revise and resubmit, at a glance." },
      { icon: "materials", title: "Takeoffs from the approved revision", text: "Quantities come from the drawing that's actually approved." },
      { icon: "delivery", title: "Work orders", text: "Released to the factory or the site from the right revision." },
      { icon: "issue", title: "Nothing built from an old drawing", text: "Superseded revisions are marked everywhere they appear." },
      { icon: "checklist", title: "Submittals", text: "Material submittals with their status and comments." },
    ],
    crew: { expression: "thinking", caption: "Checking it's the approved revision." },
  },
];

export const product = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
