import type { Metadata } from "next";
import { BOOK_HREF, BookDialog, EMAIL } from "@/components/lab-c/book";
import { CALL, LabFooter, LabHeader } from "@/components/lab-c/chrome";
import { Day } from "@/components/lab-c/day";
import { Hero, Who } from "@/components/lab-c/hero";
import { Record } from "@/components/lab-c/record";
import { Export } from "@/components/lab-c/export";
import { sampleDate, wallMonths } from "@/components/lab-c/sample-day";
import { Pricing } from "@/components/lab-c/pricing";
import { TryIt } from "@/components/lab-c/try-it";
import { HeroWall } from "@/components/lab-c/wall";
import { labFontVariables } from "@/components/lab-c/fonts";
import { drawn, hand, readTune, tuneAttrs } from "@/components/lab-c/tune";
import "@/components/lab-c/lab-c.css";

export const metadata: Metadata = {
  title: "Lab C, course by course",
  robots: { index: false, follow: false },
};

// The sample date is the last finished working day in Cairo, so the page is rebuilt every hour.
export const revalidate = 3600;

const FIELDS = [
  ["Site, date and weather", "Recorded by the engineer: the weather, and any wind, rain or heat that stopped work, from when to when."],
  ["Manpower", "Who was on site, by trade."],
  ["Equipment", "Each machine on site and its hours."],
  ["Work done", "Progress on each item, like 120 m² of blockwork on level 7."],
  ["Delays", "What stopped or slowed work, from when to when, and why."],
  ["Photos", "Taken on site, inside the report."],
  ["Tomorrow's plan", "What the site does next."],
  ["Sent by", "The site engineer's name and the time they sent it."],
] as const;

// Lines that hold a founder fact still in brackets show only with ?confirm, so the review build reads clean.
const LEDGER = [
  ["Not on anyone's phone", "Every report is saved to your company's account. A lost phone or a new engineer loses nothing."],
  ["Only your people", "Each company's reports are kept apart. Only people you add can open them. We never sell them."],
  ["Where they are kept", "On [provider] servers in [region]."],
  ["Take them all, any time", "Download every report as a PDF, and the numbers as a spreadsheet. No fee, no request."],
  ["If you leave, or we close", "Stop paying, and you can still read and download your reports for [period]. If Klarable closes, you get at least [90 days] to download everything, as PDFs and a spreadsheet."],
] as const;

const QUESTIONS = [
  {
    id: "q-why",
    q: "Why not WhatsApp, Excel or a suite like Procore?",
    a: "Klarable Field does one job: a daily report from each site, written on site, sent to you every evening and kept by date. It is not a project management suite. Keep WhatsApp for talking.",
  },
  {
    id: "q-true",
    q: "How do I know the report is true?",
    a: "Each Klarable Field report shows who sent it and when.",
  },
  {
    id: "q-dispute",
    q: "Will this help when a delay is disputed?",
    a: "Klarable Field gives you a dated daily record of manpower, equipment, delays and photos, written on the day. Disputes are argued over records like these. We don't write notices or give legal advice.",
  },
];

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function LabC({ searchParams }: Props) {
  const params = await searchParams;
  const confirm = params.confirm !== undefined;
  const tune = readTune(params);
  const ledger = confirm ? LEDGER : LEDGER.filter(([, d]) => !d.includes("["));
  const date = sampleDate();
  const months = wallMonths(date);
  return (
    <div data-lab="c" className={`lc-root ${labFontVariables}`} {...tuneAttrs(tune)}>
      <LabHeader />

      <Hero date={date} confirm={confirm} character={tune.t1 === "b"} />

      <Who drawn={drawn(tune)} />

      <section className="lc-section lc-section-try" id="try-it" aria-labelledby="lc-try">
        <div className="lc-container">
          <div className="lc-intro">
            <h2 id="lc-try" className="lc-h2">
              What goes into a daily site report.
            </h2>
            <div className="lc-intro-body">
              <p className="lc-lead">
                A daily site report records one site&apos;s day: the weather, who worked, with what, what got done, any delays, and tomorrow&apos;s plan. Some teams call it a daily progress report (DPR), a site diary or a daily construction report.
              </p>
              <p className="lc-body">Klarable Field is daily site report software: your engineers fill the report in on site, and you get one PDF per site every evening.</p>
            </div>
          </div>
          <p className="lc-instruction">Try it: change this sample report, then press Send.</p>
          <TryIt date={date} />
          <dl className="lc-fields">
            {FIELDS.map(([t, d]) => (
              <div key={t}>
                <dt>{t}</dt>
                <dd>{d}</dd>
              </div>
            ))}
          </dl>
          <p className="lc-quiet">
            <a href={BOOK_HREF} data-book="">
              Book a 30-minute demo
            </a>
            . We will show you this with one of your own sites.
          </p>
        </div>
      </section>

      <section className="lc-section" id="how-it-works" aria-labelledby="lc-how">
        <div className="lc-container">
          <div className="lc-intro">
            <h2 id="lc-how" className="lc-h2">
              How a day on site becomes one report by evening.
            </h2>
            <div className="lc-intro-body">
              <p className="lc-lead">With Klarable Field, your site engineer writes things down as they happen and sends one report before the shift ends.</p>
              <p className="lc-body">We built it around the site engineer&apos;s day, so your office gets a report it can use as it is.</p>
            </div>
          </div>
          <Day date={date} />
          <ul className="lc-doubts lc-measure">
            <li>Klarable Field records who sent the report, when, and the photos. It does not follow anyone&apos;s location.</li>
            <li>Keep WhatsApp for talking. Every report is saved to your company&apos;s account, not left on one phone.</li>
          </ul>
        </div>
      </section>

      <section className="lc-section lc-section-record" id="record" aria-labelledby="lc-record">
        <div className="lc-container">
          <div className="lc-intro">
            <h2 id="lc-record" className="lc-h2">
              Every daily site report, kept by site and date.
            </h2>
            <div className="lc-intro-body">
              <p className="lc-lead">When the consultant asks what happened on site on a day in March, you open that day&apos;s report: who was there, what ran, what stopped, and the photos, as written that evening.</p>
              <p className="lc-body">Each report keeps the time it was sent.</p>
            </div>
          </div>
          <Record date={date} months={months} />
        </div>
      </section>

      <section className="lc-section" id="pricing" aria-labelledby="lc-price">
        <div className="lc-container">
          <div className="lc-intro">
            <h2 id="lc-price" className="lc-h2">
              What it costs, and how it starts.
            </h2>
            <div className="lc-intro-body">
              <p className="lc-lead">{confirm ? "Klarable Field costs EGP [x] per site per month." : "Klarable Field is priced per site, per month."} Everyone on that site is included.</p>
            </div>
          </div>
          <Pricing confirm={confirm} months={months} />
          <div className="lc-split lc-starts">
            <div>
              <h3 className="lc-h3">How it starts.</h3>
              <ol className="lc-starts-list">
                <li>
                  <span className="lc-mono">1</span>
                  <p>We talk for 30 minutes, on a call or on WhatsApp. A founder replies the same working day.</p>
                </li>
                <li>
                  <span className="lc-mono">2</span>
                  <p>A founder sets up your first site with your engineers, on their own phones.</p>
                </li>
                <li>
                  <span className="lc-mono">3</span>
                  <p>You use it for 30 days, then decide.</p>
                </li>
              </ol>
              {confirm && <p className="lc-body lc-starts-after">Something not working? Message a founder on WhatsApp. We answer within [hours] on [days].</p>}
            </div>
            <div className="lc-card lc-cta">
              <a href={BOOK_HREF} data-book="" className="lc-btn lc-press">
                Book a 30-minute demo
              </a>
              <p>
                <a href={`mailto:${EMAIL}?subject=One%20old%20report`}>Not ready for a call? Send us one old report with names removed.</a>
              </p>
              {confirm && <p>We send it back in Klarable Field&apos;s format within [3] working days, so you see your own report in it.</p>}
            </div>
          </div>
        </div>
      </section>

      <section className="lc-section" id="your-data" aria-labelledby="lc-data">
        <div className="lc-container">
          <div className="lc-intro">
            <h2 id="lc-data" className="lc-h2">
              Your daily site reports stay with your company.
            </h2>
            <div className="lc-intro-body">
              <p className="lc-lead">Your reports belong to your company. Only your people see them, and you can take them all.</p>
            </div>
          </div>
          <div className="lc-split">
            <dl className="lc-ledger">
              {ledger.map(([t, d]) => (
                <div key={t}>
                  <dt>{t}</dt>
                  <dd>{d}</dd>
                </div>
              ))}
            </dl>
            <Export months={months} />
          </div>
        </div>
      </section>

      <section className="lc-section" id="questions" aria-labelledby="lc-q">
        <div className="lc-container">
          <div className="lc-intro">
            <h2 id="lc-q" className="lc-h2">
              Questions.
            </h2>
            <p className="lc-lead lc-intro-body">What contractors ask us about daily site reports before a demo, answered plainly.</p>
          </div>
          <div className="lc-split">
            <div className="lc-qs">
              {QUESTIONS.map((q) => (
                <div key={q.id} className="lc-qa" id={q.id}>
                  <h3>{q.q}</h3>
                  <p>{q.a}</p>
                </div>
              ))}
            </div>
            <aside className="lc-card lc-makers" id="about" aria-labelledby="lc-makers">
              <h3 id="lc-makers" className="lc-h3">
                Who makes Klarable.
              </h3>
              <p className="lc-body">Klarable is a software company in Cairo, founded by Omar Sadek and Mohammed Shoukry.</p>
              <p className="lc-makers-line">Klarable is new, so we set up every company ourselves. You will know both of us by name.</p>
              <ul className="lc-founders">
                <li>
                  <b>Omar Sadek</b>
                  <span>Builds Klarable Field.</span>
                </li>
                <li>
                  <b>Mohammed Shoukry</b>
                  <span>Sets up your sites with you.</span>
                </li>
              </ul>
              {confirm && <p className="lc-mono lc-makers-check">[Legal name] · Registered in Egypt · Commercial registration [number] · [Street], Cairo</p>}
              <a href={BOOK_HREF} data-book="" className="lc-btn lc-btn-ghost lc-press">
                Book a 30-minute demo
              </a>
            </aside>
          </div>
        </div>
      </section>

      <section className="lc-close" id="book" aria-labelledby="lc-close">
        <div className="lc-container lc-close-in">
          <h2 id="lc-close" className="lc-h2">
            See it on your own sites.
          </h2>
          <p className="lc-close-note">We will walk you through one sample day, look at how your sites report today, and tell you plainly if Klarable fits.</p>
          {hand(tune) && (
            <div className="lc-close-sign" aria-hidden="true">
              <span>Omar Sadek</span>
              <span>Mohammed Shoukry</span>
            </div>
          )}
          <p className="lc-close-names">
            <span>Omar Sadek, product and engineering</span> · <span>Mohammed Shoukry, customers</span>
          </p>
          <div className="lc-close-actions">
            <a href={BOOK_HREF} data-book="" className="lc-btn lc-press">
              Book a 30-minute demo
            </a>
            {confirm && <p className="lc-close-call">{CALL}</p>}
          </div>
          <p className="lc-close-links">
            <a href="#try-it">See a sample daily report</a>
            <span aria-hidden="true"> · </span>
            <a href="mailto:?subject=Klarable%20Field">Send this page to your PM or your business partner</a>
          </p>
        </div>
        {hand(tune) && (
          <p className="lc-close-line" aria-hidden="true">
            Built one day at a time.
          </p>
        )}
        <div className="lc-close-wall">
          <HeroWall half={1700} unit={56} asleep className="lc-hide-sm" />
          <HeroWall half={700} unit={46} asleep className="lc-show-sm" />
        </div>
      </section>

      <LabFooter confirm={confirm} />
      <BookDialog />
    </div>
  );
}
