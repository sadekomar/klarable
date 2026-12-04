import Link from "next/link";
import type { ReactNode } from "react";
import { ContactButton } from "@/components/site/contact-button";
import { SitesSlider } from "./pricing";

// Scope item 7: plain text from COPY.md 9 to 11 on white. Brackets are values a founder has not set yet;
// they stay visible as brackets rather than being guessed. Answers that depend on an unconfirmed fact are left out.

function Facts({ rows, label }: { rows: [string, ReactNode][]; label: string }) {
  return (
    <dl className="lb-facts" aria-label={label}>
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Pricing() {
  return (
    <section className="sec lb-plain" id="pricing" aria-labelledby="lb-price">
      <div className="wrap">
        <h2 id="lb-price" className="h2">
          What it costs, and how it starts.
        </h2>
        <p className="lead">Klarable Field costs EGP [x] per site per month. Everyone on that site is included.</p>

        <div className="lb-price-grid">
          <div className="lb-figure">
            <p className="fig">EGP [x]</p>
            <p className="per">per site, per month</p>
            <SitesSlider />
            <p className="body lb-founders">We price by site, the way contractors run their work. Bring the whole site team.</p>
          </div>
          <Facts
            label="Pricing facts"
            rows={[
              ["What a site is", "One project location, like one building or one compound. Tell us how you split your work, and we will price it before the demo."],
              ["When a site is billed", "In any month when at least one report is sent from it. A paused or finished site costs nothing."],
              ["People", "No per-person fees. Engineers, foremen, PMs and owners all use it."],
              ["Tax", "In Egyptian pounds, before 14% VAT, with an e-invoice."],
              ["Term", "Monthly. No contract, no annual payment, no setup fee."],
              ["Paying", "Bank transfer or InstaPay."],
            ]}
          />
        </div>

        <h3 className="h3">How it starts.</h3>
        <ol className="lb-start">
          <li>
            <span className="n">1</span>
            <span>We talk for 30 minutes, on a call or on WhatsApp.</span>
          </li>
          <li>
            <span className="n">2</span>
            <span>A founder sets up your first site with your engineers, on their own phones.</span>
          </li>
          <li>
            <span className="n">3</span>
            <span>You use it for 30 days, then decide.</span>
          </li>
        </ol>

        <div className="lb-cta-row">
          <ContactButton topic="Klarable Field" />
          <p className="small">
            Not ready for a call?{" "}
            <a className="tl" href="mailto:contact@klarable.com?subject=One%20old%20report">
              Send us one old report with names removed.
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

export function YourData() {
  return (
    <section className="sec lb-plain" id="your-data" aria-labelledby="lb-data">
      <div className="wrap">
        <h2 id="lb-data" className="h2">
          Your daily site reports stay with your company.
        </h2>
        <p className="lead">Your reports belong to your company. Only your people see them, and you can take them all.</p>
        <Facts
          label="How your reports are kept"
          rows={[
            ["Not on anyone's phone", "Every report is saved to your company's account. A lost phone or a new engineer loses nothing."],
            ["Only your people", "Each company's reports are kept apart. Only people you add can open them. We never sell them."],
            ["Where they are kept", "On [provider] servers in [region]."],
            ["Take them all, any time", "Download every report as a PDF. No fee, no request."],
            ["If you leave, or we close", "Stop paying, and you can still read and download your reports for [period]. If Klarable closes, you get at least [90 days] to download everything."],
          ]}
        />

        <h3 className="h3">Who makes Klarable.</h3>
        <p className="body">Klarable is a software company in Cairo, founded by Omar Sadek and Mohammed Shoukry.</p>
        <p className="body" style={{ marginTop: 8 }}>
          Klarable is new, so we set up every company ourselves. You will know both of us by name.
        </p>
        <ul className="lb-people">
          <li>
            <Link href="/about#omar-sadek">
              <b>Omar Sadek</b>
              <span>Builds Klarable Field.</span>
            </Link>
          </li>
          <li>
            <Link href="/about#mohammed-shoukry">
              <b>Mohammed Shoukry</b>
              <span>Sets up your sites with you.</span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}

const QA: { id: string; q: string; a: string }[] = [
  {
    id: "q-watch",
    q: "Is this to watch site engineers?",
    a: "No. Klarable Field records the day's work under the engineer's name. It does not track anyone's location.",
  },
  { id: "q-true", q: "How do I know the report is true?", a: "Each Klarable Field report shows who sent it and when." },
  {
    id: "q-why",
    q: "Why not WhatsApp, Excel or a suite like Procore?",
    a: "Klarable Field does one job: a daily report from each site, written on site, sent to you every evening and kept by date. It is not a project management suite. Keep WhatsApp for talking.",
  },
  {
    id: "q-dispute",
    q: "Will this help when a delay is disputed?",
    a: "Klarable Field gives you a dated daily record of manpower, equipment, delays and photos, written on the day. Disputes are argued over records like these. We don't write notices or give legal advice.",
  },
];

export function Questions() {
  return (
    <section className="sec lb-plain" id="questions" aria-labelledby="lb-q">
      <div className="wrap">
        <h2 id="lb-q" className="h2">
          Questions.
        </h2>
        <p className="lead">What contractors ask us about daily site reports before a demo, answered plainly.</p>
        <div className="lb-qa">
          {QA.map((x) => (
            <div key={x.id} className="item">
              <h3 id={x.id}>{x.q}</h3>
              <p>{x.a}</p>
            </div>
          ))}
          <div className="item">
            <h3 id="not-yet">What Klarable Field does not do yet</h3>
            <ul>
              <li>Connecting to other software: no. Reports download as PDF, and you don&apos;t need anything else.</li>
            </ul>
          </div>
        </div>
        <div className="lb-cta-row">
          <ContactButton topic="Klarable Field" />
          <p className="small">
            Rather write first? Email{" "}
            <a className="tl" href="mailto:contact@klarable.com">
              contact@klarable.com
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
