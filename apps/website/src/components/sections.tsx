import { Button } from "./button";
import { Logo, Mark } from "./logo";
import { FieldPhone } from "./mocks/field-phone";
import { OfficeRegister } from "./mocks/office-register";
import { SalesBoard } from "./mocks/sales-board";
import { CONTACT_EMAIL, WALKTHROUGH_HREF } from "./site";

function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`px-6 md:px-12 ${className}`}>
      <div className="mx-auto max-w-[1240px]">{children}</div>
    </section>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="type-label text-blue">{children}</p>;
}

/* ------------------------------------------------------------------ */

const ORIGINS = [
  {
    trade: "Aluminium facades",
    detail:
      "Daily reports from every site, and shop drawings, takeoffs and work orders flowing from the technical office to the factory.",
    uses: "Field · Office",
  },
  {
    trade: "HVAC, MEP and fire safety",
    detail:
      "Every inquiry, RFQ, cost sheet and quote in one place, with follow-ups that no longer slip through WhatsApp.",
    uses: "Sales",
  },
];

export function Origin() {
  return (
    <Section className="py-24 md:py-32">
      <div className="reveal grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div className="flex flex-col gap-5">
          <Eyebrow>Where it comes from</Eyebrow>
          <h2 className="type-h2">Built inside two working companies.</h2>
        </div>
        <div className="flex flex-col gap-8">
          <p className="type-lead text-body">
            Klarable started as the tools an aluminium facade manufacturer and
            an MEP contractor in Egypt needed to run their own work. Their
            engineers, estimators and managers use them every day. Now we are
            building them for companies like theirs.
          </p>
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {ORIGINS.map((o) => (
              <li key={o.trade} className="flex flex-col gap-3 bg-surface p-6">
                <span className="type-label text-muted">{o.uses}</span>
                <span className="text-[19px] font-semibold tracking-[-0.01em]">
                  {o.trade}
                </span>
                <span className="type-body text-body">{o.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */

const PRODUCTS = [
  {
    name: "Field",
    line: "Daily site reports, from the phone, before the engineer leaves site.",
    points: [
      "Check-in at site, with photos and weather",
      "Manpower by trade, progress by zone",
      "Inspections and snags with owners and dates",
      "One summary for the project manager each evening",
    ],
    mock: "field",
  },
  {
    name: "Sales",
    line: "Every opportunity from first inquiry to signed quote.",
    points: [
      "Companies, people and meetings in one place",
      "RFQs and cost sheets that turn into quotes",
      "Follow-ups that remind the owner, not the manager",
      "A pipeline you can trust on Sunday morning",
    ],
    mock: "sales",
  },
  {
    name: "Office",
    line: "A technical office where drawings, materials and the factory agree.",
    points: [
      "Shop drawing register with revisions and consultant status",
      "Material takeoffs straight from the approved revision",
      "Work orders released to the factory",
      "Nothing built from a superseded drawing",
    ],
    mock: "office",
  },
] as const;

export function Products() {
  return (
    <Section id="products" className="py-24 md:py-32">
      <div className="reveal flex max-w-[720px] flex-col gap-5">
        <Eyebrow>Products</Eyebrow>
        <h2 className="type-h2">Three products, one picture of the company.</h2>
        <p className="type-lead text-body">
          Start with the one that hurts most. They share the same projects,
          customers and people, so each one you add makes the others clearer.
        </p>
      </div>

      <div className="mt-16 flex flex-col gap-6">
        {PRODUCTS.map((p, i) => (
          <article
            key={p.name}
            className="reveal grid items-center gap-10 overflow-hidden rounded-[28px] border border-line bg-surface p-6 md:p-10 lg:grid-cols-2 lg:gap-16"
          >
            <div
              className={`flex flex-col gap-6 ${i % 2 === 1 ? "lg:order-2" : ""}`}
            >
              <div className="flex items-center gap-3">
                <Mark className="h-6 w-auto" />
                <span className="type-label text-muted">
                  Klarable {p.name}
                </span>
              </div>
              <h3 className="type-h3 max-w-[460px]">{p.line}</h3>
              <ul className="flex flex-col border-t border-line">
                {p.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 border-b border-line py-3 type-body text-body"
                  >
                    <span
                      aria-hidden
                      className="mt-[9px] size-1.5 shrink-0 rounded-full bg-blue"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <div className="blueprint -m-2 flex min-h-[340px] items-center justify-center overflow-hidden rounded-2xl border border-line p-6 md:p-8">
              {p.mock === "field" && <FieldPhone />}
              {p.mock === "sales" && (
                <div className="w-full overflow-x-auto">
                  <SalesBoard className="min-w-[560px]" />
                </div>
              )}
              {p.mock === "office" && <OfficeRegister className="w-full" />}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */

const AUTOMATIONS = [
  {
    when: "08:10",
    title: "An RFQ arrives by email",
    body: "Klarable reads the bill of quantities, drafts the cost sheet from your price list, and flags the items with no price.",
  },
  {
    when: "17:45",
    title: "The site reports are in",
    body: "The project manager gets one summary: what moved, who was on site, and what is blocked.",
  },
  {
    when: "Day 7",
    title: "A quote has had no reply",
    body: "Klarable drafts the follow-up for the sales owner to check and send.",
  },
];

export function Automation() {
  return (
    <section className="px-3 md:px-5">
      <div className="mx-auto max-w-[1400px] overflow-hidden rounded-[28px] bg-ink px-6 py-24 text-white md:px-12 md:py-32">
        <div className="mx-auto grid max-w-[1240px] gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div className="reveal flex flex-col gap-5">
            <p className="type-label text-[#8fa2ff]">Coming next</p>
            <h2 className="type-h2">The work between the screens.</h2>
            <p className="type-lead text-white/70">
              Most of a coordinator&apos;s day is moving information from one
              place to another. We are teaching Klarable to do that part, and
              to leave the decisions to your people.
            </p>
          </div>
          <ol className="reveal flex flex-col">
            {AUTOMATIONS.map((a) => (
              <li
                key={a.title}
                className="grid grid-cols-[72px_1fr] gap-5 border-t border-white/12 py-7 last:border-b"
              >
                <span className="font-mono text-[13px] text-[#8fa2ff] tabular-nums">
                  {a.when}
                </span>
                <div className="flex flex-col gap-2">
                  <span className="text-[19px] font-semibold tracking-[-0.01em]">
                    {a.title}
                  </span>
                  <span className="type-body text-white/70">{a.body}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const STEPS = [
  {
    title: "We sit with your team",
    body: "We see how work moves today, across WhatsApp, Excel and paper, before we change anything.",
  },
  {
    title: "We set Klarable up around it",
    body: "Your forms, your approvals, your units and your project codes.",
  },
  {
    title: "One team goes live",
    body: "Usually one site or the sales team first, so people see it work before everyone moves.",
  },
  {
    title: "It keeps getting better",
    body: "What we build for one customer, every customer gets.",
  },
];

export function How() {
  return (
    <Section id="how" className="py-24 md:py-32">
      <div className="reveal flex max-w-[720px] flex-col gap-5">
        <Eyebrow>How we work</Eyebrow>
        <h2 className="type-h2">Set up around how you already work.</h2>
      </div>
      <ol className="reveal mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <li key={s.title} className="flex flex-col gap-4 bg-surface p-6 md:p-7">
            <span className="font-mono text-[13px] text-blue tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="text-[19px] font-semibold tracking-[-0.01em]">
              {s.title}
            </span>
            <span className="type-body text-body">{s.body}</span>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* ------------------------------------------------------------------ */

const FOUNDERS = [
  {
    name: "Mohammed Shoukry",
    role: "Customers",
    body: "Runs an aluminium facade manufacturer and an MEP contractor in Egypt, and has lived every problem Klarable solves.",
  },
  {
    name: "Omar Sadek",
    role: "Product and engineering",
    body: "Designed and built the tools both companies run on, and leads everything Klarable makes.",
  },
];

export function Company() {
  return (
    <Section id="company" className="pb-24 md:pb-32">
      <div className="reveal grid gap-10 border-t border-line pt-16 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div className="flex flex-col gap-5">
          <Eyebrow>Company</Eyebrow>
          <h2 className="type-h2">A contractor and an engineer.</h2>
        </div>
        <ul className="grid gap-6 sm:grid-cols-2">
          {FOUNDERS.map((f) => (
            <li key={f.name} className="flex flex-col gap-2">
              <span className="text-[19px] font-semibold tracking-[-0.01em]">
                {f.name}
              </span>
              <span className="type-label text-muted">{f.role}</span>
              <span className="type-body mt-1 text-body">{f.body}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */

export function Cta() {
  return (
    <section className="px-3 md:px-5">
      <div className="blueprint mx-auto flex max-w-[1400px] flex-col items-start gap-8 rounded-[28px] border border-line px-6 py-20 md:px-12 md:py-28">
        <h2 className="type-h2 max-w-[820px]">
          Show us how your company runs. We&apos;ll show you how it looks
          clear.
        </h2>
        <p className="type-lead max-w-[560px] text-body">
          A walkthrough takes 30 minutes, with your own projects in mind.
        </p>
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <Button href={WALKTHROUGH_HREF} variant="blue">
            Book a walkthrough
          </Button>
          <span className="font-mono text-[14px] text-body select-all">
            {CONTACT_EMAIL}
          </span>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="px-6 py-12 md:px-12">
      <div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-6 text-[14px] text-muted sm:flex-row sm:items-center">
        <span className="text-[20px] text-ink">
          <Logo />
        </span>
        <span>Cairo, Egypt · © 2026 Klarable</span>
      </div>
    </footer>
  );
}
