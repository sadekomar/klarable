import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Wordmark } from "@/components/brand/Logo";
import { DayStage } from "@/components/lab-a/day";
import { EveningPdf } from "@/components/lab-a/evening-pdf";
import { HeroStage } from "@/components/lab-a/hero-stage";
import { PdfPage1, Sheet, StampPlate, WallStrip, coursePieces, unitD } from "@/components/lab-a/parts";
import { RecordWall } from "@/components/lab-a/record";
import { sampleDate } from "@/components/lab-a/sample-day";
import { TakenApart } from "@/components/lab-a/taken-apart";
import "@/components/lab-a/lab-a.css";

// Lab A, "The drawing set" (docs/landing/design/DIRECTIONS.md). Copy from docs/landing/COPY.md, word for word.
export const metadata: Metadata = {
  title: "Lab A, the drawing set",
  robots: { index: false, follow: false },
};

// The sample date is the last finished working day in Cairo, so the page is rebuilt through the day.
export const revalidate = 3600;

const DEMO = "mailto:contact@klarable.com?subject=Klarable%20Field%20demo";

const STEPS = [
  "07:10. Eng. Hany opens today's report for Tower B on his own phone.",
  "10:20. People and equipment go in: 26 on site, by trade, and the tower crane.",
  "11:00. Wind stops the crane. He adds it with a photo, then or later in the day. At 14:00 the crane is working again.",
  "13:30. The MEP subcontractor's pressure test on the level 3 riser fails. He notes it with a photo.",
  "17:42. He sends it from site. His name and the send time are on it.",
  "By evening, you have one PDF per site. You choose who else gets it, by email.",
  "Every report is kept by site and date.",
];

const TRADES = [
  ["General contracting", "blockwork, pours, cranes"],
  ["MEP", "pipework and ductwork done, pressure tests"],
  ["Aluminium and facades", "panels installed by elevation and floor, brackets, sealant, access"],
  ["Finishing", "plaster, tiles"],
  ["Steel structures", "erection, bolting"],
];

const QUESTIONS = [
  { id: "q-watch", q: "Is this to watch site engineers?", a: "No. Klarable Field records the day's work under the engineer's name. It does not track anyone's location." },
  { id: "q-true", q: "How do I know the report is true?", a: "Each Klarable Field report shows who sent it and when." },
  { id: "q-why", q: "Why not WhatsApp, Excel or a suite like Procore?", a: "Klarable Field does one job: a daily report from each site, written on site, sent to you every evening and kept by date. It is not a project management suite. Keep WhatsApp for talking." },
  { id: "q-dispute", q: "Will this help when a delay is disputed?", a: "Klarable Field gives you a dated daily record of manpower, equipment, delays and photos, written on the day. Disputes are argued over records like these. We don't write notices or give legal advice." },
];

function FooterCourse() {
  const h = 14, ps = coursePieces(9, h, false);
  return (
    <svg className="la-fcourse" viewBox="0 0 2000 18" preserveAspectRatio="xMinYMid meet" aria-hidden="true">
      <path fill="#DDD8CF" d={ps.map((p) => unitD(p.x, 2, p.w, h)).join("")} />
      <path d={`M${ps[8]!.x + ps[8]!.w} 3Q1300 6 2000 3`} stroke="#1D2B45" strokeOpacity="0.7" fill="none" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export default function LabA() {
  const date = sampleDate();
  return (
    <div className="la" data-lab="a">
      <header className="la-nav">
        <div className="la-wrap la-nav-in">
          <a href="#top" aria-label="Klarable home" className="la-wm"><Wordmark ascender={20} /></a>
          <nav className="la-links" aria-label="Main">
            <a href="#how-it-works">How it works</a>
            <a href="#questions">Questions</a>
            <Link href="/about">About</Link>
          </nav>
          <a className="la-btn la-btn-sm" href={DEMO}><span className="la-dk">Book a 30-minute demo</span><span className="la-mb">Book a demo</span></a>
        </div>
      </header>

      <div id="top">
        {/* 1. Hero */}
        <section className="la-hero">
          <div className="la-wrap la-hero-grid">
            <div className="la-hero-text">
              <h1 className="la-h1">Your site engineers send the daily report. You read it by evening.</h1>
              <p className="la-sub">Klarable Field is a daily site report app for construction and contracting companies. Your site engineers fill it in on their phones: manpower, equipment, work done, delays and photos. You get one PDF per site, with the engineer&apos;s name and send time on it.</p>
              <div className="la-actions">
                <a className="la-btn" href={DEMO}>Book a 30-minute demo</a>
              </div>
              <p className="la-links2"><a className="la-tl" href="#daily-site-report">See a sample daily report</a></p>
              <p className="la-status">Free sample report, no email needed</p>
            </div>
            <div className="la-hero-art">
              <Sheet sheet="K-01" drawing="Daily site report" date={date} className="la-dk-sheet">
                <HeroStage>
                  <PdfPage1 date={date} />
                </HeroStage>
                <WallStrip width={540} h={20} rows={2} topUnits={6} className="la-hero-wall" />
              </Sheet>
              <div className="la-hero-crop">
                <PdfPage1 date={date} crop />
                <WallStrip width={358} h={14} rows={1} topUnits={5} className="la-hero-wall-m" />
              </div>
              <p className="la-method">Sample company and invented data.</p>
            </div>
          </div>
        </section>

        <div className="la-risk"><p className="la-wrap">Start with one site. Nobody pays per person.</p></div>

        {/* 4. Who it's for */}
        <section className="la-sec" id="who-its-for">
          <div className="la-wrap">
            <h2 className="la-h2">Made for contractors with more than one site.</h2>
            <p className="la-lead">Klarable Field is for contractors and subcontractors in Egypt with work on two or more sites, and for the technical office that keeps their records.</p>
            <ul className="la-trades" aria-label="Trades">
              {TRADES.map(([name, what]) => (
                <li key={name}><b>{name}</b><span>{what}</span></li>
              ))}
              <li className="la-trades-not"><b>One site, and you are there every day?</b><span>A notebook may be enough.</span></li>
            </ul>
            <p className="la-outside">Klarable Field is for contractors in Egypt today. We are not selling in Saudi Arabia or the UAE yet. <a className="la-tl" href="mailto:contact@klarable.com?subject=Klarable%20Field%20outside%20Egypt">Tell us</a> your city and we will write when we do.</p>
          </div>
        </section>

        {/* 5. Showpiece 1: the report, taken apart */}
        <section className="la-sec la-sec-tight" id="daily-site-report">
          <div className="la-wrap">
            <h2 className="la-h2">What goes into a daily site report.</h2>
            <p className="la-lead">A daily site report records one site&apos;s day: the weather, who worked, with what, what got done, any delays, and tomorrow&apos;s plan.</p>
            <p className="la-lead la-lead-2">Some teams call it a daily progress report (DPR), a site diary or a daily construction report. Klarable Field is daily site report software: your engineers fill the report in on site, and you get one PDF per site every evening.</p>
            <p className="la-instr">Try it: change this sample report, then press Send.</p>
            <Sheet sheet="K-02" drawing="The report, taken apart" date={date} className="la-sp1">
              <TakenApart />
            </Sheet>
            <div className="la-cta-row">
              <a className="la-btn" href={DEMO}>Book a 30-minute demo</a>
              <p className="la-mono">We will show you this with one of your own sites.</p>
            </div>
          </div>
        </section>

        {/* Plate before How it works */}
        <figure className="la-plate">
          <Image src="/lab/a/c08-wheelbarrow-1920.webp" alt="" width={1920} height={1289} sizes="100vw" quality={70} />
          <figcaption className="la-wrap">
            <StampPlate>George Hendrik Breitner, Building site with two workers at a wheelbarrow, c. 1898 to 1914. Rijksmuseum.</StampPlate>
          </figcaption>
        </figure>

        {/* 6. How it works */}
        <section className="la-sec" id="how-it-works">
          <div className="la-wrap">
            <h2 className="la-h2">How a day on site becomes one report by evening.</h2>
            <p className="la-lead">With Klarable Field, your site engineer writes things down as they happen and sends one report before the shift ends.</p>
            <p className="la-founders">We built it around the site engineer&apos;s day, so your office gets a report it can use as it is.</p>
            <Sheet sheet="K-03" drawing="One day at Tower B" date={date} className="la-k03">
              <DayStage steps={STEPS} dateShort={date.short} />
            </Sheet>

            <div className="la-evening-wrap">
              <div className="la-evening-text">
                <p className="la-ev-n">6</p>
                <p className="la-ev-t">By evening, you have one PDF per site. You choose who else gets it, by email.</p>
                <p className="la-mono">Sample company and invented data.</p>
                <ul className="la-doubts">
                  <li>Klarable Field records who sent the report, when, and the photos. It does not follow anyone&apos;s location.</li>
                  <li>Keep WhatsApp for talking. Every report is saved to your company&apos;s account, not left on one phone.</li>
                </ul>
              </div>
              <EveningPdf date={date} page1={<PdfPage1 date={date} seal className="la-epage" />} />
            </div>

            <figure className="la-readers" aria-label="Who reads the report">
              <ol>
                <li><b>Site engineer</b><span>sends it</span></li>
                <li><b>You</b><span>read it by evening</span></li>
                <li><b>Technical office</b><span>at month end</span></li>
              </ol>
            </figure>
          </div>
        </section>

        {/* 8. The record: the wall of days */}
        <section className="la-sec la-sec-record" id="record">
          <div className="la-wrap">
            <h2 className="la-h2">Every daily site report, kept by site and date.</h2>
            <p className="la-lead">When the consultant asks what happened on site on a day in March, you open that day&apos;s report: who was there, what ran, what stopped, and the photos, as written that evening.</p>
            <p className="la-body">Each report keeps the time it was sent.</p>
          </div>
          <div className="la-wrap la-wrap-wide">
            <Sheet sheet="K-04" drawing="Built one day at a time." date={date} className="la-k04">
              <RecordWall date={date} />
            </Sheet>
          </div>
        </section>

        {/* 10. Your reports */}
        <section className="la-sec" id="your-data">
          <div className="la-wrap la-data-grid">
            <div>
              <h2 className="la-h2">Your daily site reports stay with your company.</h2>
              <p className="la-lead">Your reports belong to your company. Only your people see them, and you can take them all.</p>
              <dl className="la-ledger">
                <div><dt>Not on anyone&apos;s phone</dt><dd>Every report is saved to your company&apos;s account. A lost phone or a new engineer loses nothing.</dd></div>
                <div><dt>Only your people</dt><dd>Each company&apos;s reports are kept apart. Only people you add can open them. We never sell them.</dd></div>
                <div><dt>Take them all, any time</dt><dd>Download every report as a PDF. No fee, no request.</dd></div>
              </dl>
              <h3 className="la-h3">Who makes Klarable.</h3>
              <p className="la-body">Klarable is a software company in Cairo, founded by Omar Sadek and Mohammed Shoukry. Klarable is new, so we set up every company ourselves. You will know both of us by name.</p>
            </div>
            <figure className="la-book">
              <Image src="/lab/a/c01-account-book-1280.webp" alt="" width={1280} height={1988} sizes="(max-width: 760px) 100vw, 420px" quality={70} />
              <figcaption><StampPlate>Jules-Edmond-Charles Lachaise, Interior Decorator&apos;s Account Book of Hours Spent, 1846. The Met.</StampPlate></figcaption>
            </figure>
          </div>
        </section>

        {/* 11. Questions */}
        <section className="la-sec" id="questions">
          <div className="la-wrap la-narrow">
            <h2 className="la-h2">Questions.</h2>
            <p className="la-lead">What contractors ask us about daily site reports before a demo, answered plainly.</p>
            <div className="la-faq">
              {QUESTIONS.map((x) => (
                <div key={x.id} id={x.id}>
                  <h3>{x.q}</h3>
                  <p>{x.a}</p>
                </div>
              ))}
            </div>
            <div className="la-cta-row">
              <a className="la-btn" href={DEMO}>Book a 30-minute demo</a>
              <p className="la-mono">Rather write first? Email contact@klarable.com.</p>
            </div>
          </div>
        </section>

        {/* 12. Close */}
        <section className="la-close" id="book">
          <div className="la-wrap la-narrow la-close-in">
            <h2 className="la-h2">See it on your own sites.</h2>
            <p className="la-note">We will walk you through one sample day, look at how your sites report today, and tell you plainly if Klarable fits.</p>
            <p className="la-sign">Omar Sadek, product and engineering · Mohammed Shoukry, customers</p>
            <a className="la-btn" href={DEMO}>Book a 30-minute demo</a>
            <p className="la-links2"><a className="la-tl" href="#daily-site-report">See a sample daily report</a></p>
          </div>
        </section>
      </div>

      <footer className="la-foot">
        <div className="la-wrap">
          <div className="la-foot-cols">
            <p className="la-foot-co">Klarable makes operations software for construction, contracting and trading companies. Klarable Field, for daily site reports, is the first.</p>
            <ul>
              <li><a href="#how-it-works">How it works</a></li>
              <li><a href="#daily-site-report">Sample daily report</a></li>
              <li><a href="#questions">Questions</a></li>
            </ul>
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><a href="mailto:contact@klarable.com">contact@klarable.com</a></li>
            </ul>
          </div>
          <p className="la-mono la-foot-note" data-nosnippet="">Mock-ups on this page use a sample company and invented data.</p>
          <div className="la-foot-mark">
            <Wordmark ascender={96} className="la-foot-wm" />
            <FooterCourse />
          </div>
          <p className="la-foot-line">Built one day at a time.</p>
        </div>
      </footer>
    </div>
  );
}
