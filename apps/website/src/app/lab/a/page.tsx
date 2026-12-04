import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Wordmark } from "@/components/brand/Logo";
import { DayStage } from "@/components/lab-a/day";
import { DemoDialog } from "@/components/lab-a/demo-dialog";
import { EveningPdf } from "@/components/lab-a/evening-pdf";
import { FitWall } from "@/components/lab-a/fit-wall";
import { labFontVars } from "@/components/lab-a/fonts";
import { HeroStage } from "@/components/lab-a/hero-stage";
import { OwnerPanel } from "@/components/lab-a/owner";
import { AwakeBlock, PdfPage1, Sheet } from "@/components/lab-a/parts";
import { RecordWall } from "@/components/lab-a/record";
import { sampleDate, sunDay } from "@/components/lab-a/sample-day";
import { TakenApart } from "@/components/lab-a/taken-apart";
import { TradeArt } from "@/components/lab-a/trades-art";
import { Tune } from "@/components/lab-a/tune";
import "@/components/lab-a/lab-a.css";

// Lab A, "The drawing set" (docs/landing/design/DIRECTIONS.md). Copy from docs/landing/COPY.md, word for word.
export const metadata: Metadata = {
  title: "Lab A, the drawing set",
  robots: { index: false, follow: false },
};

// The sample date is the last finished working day in Cairo, so the page is rebuilt through the day.
export const revalidate = 3600;

const DEMO = "mailto:contact@klarable.com?subject=Klarable%20Field%20demo";

const STEP_6 = "By evening, you have one PDF per site. You choose who else gets it, by email.";

// The drawing set, in page order. The footer lists it as a sheet index.
const SHEETS = [
  { n: "K-01", name: "Report", href: "#top" },
  { n: "K-02", name: "Parts", href: "#try" },
  { n: "K-03", name: "Day", href: "#day" },
  { n: "K-04", name: "Issue", href: "#issue" },
  { n: "K-05", name: "Key plan", href: "#key-plan" },
  { n: "K-06", name: "Record", href: "#wall" },
];

const TRADES: [string, string][] = [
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

type Search = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

// Flags (DIRECTIONS B3, B6): ?tune shows the team's panel; ?t5=small|middle|large sets the Sent moment in K-02;
// ?t10=on|off the drowsy block at the footer; ?confirm=remind turns the owner's still into the Remind demo.
// Taste calls for Omar (STRATEGY 13.1), each a variant of this same page:
// ?t1=a|b    hero: the product leads (a) or the block leads, big and alive beside it (b).
// ?t7=a|b|c  headline type: Plex Sans 600 (a), Plex Serif for every headline (b), a slab cut for the H1 and the close (c).
// ?t8=none|a|b|c  human art layer: none (as built), founders' hand (a), trade line studies (b), both (c).
// ?plate=off drops the two archival plates (Breitner, Lachaise), for the yes or no on archival art.
export default async function LabA({ searchParams }: { searchParams: Search }) {
  const q = await searchParams;
  const t5 = (["small", "middle", "large"] as const).find((x) => x === one(q.t5)) ?? "middle";
  const t10 = one(q.t10) !== "off";
  const remind = one(q.confirm) === "remind";
  const tune = one(q.tune) !== undefined;
  const t1 = one(q.t1) === "b" ? "b" : "a";
  const t7 = (["a", "b", "c"] as const).find((x) => x === one(q.t7)) ?? "a";
  const t8 = (["none", "a", "b", "c"] as const).find((x) => x === one(q.t8)) ?? "none";
  const hand = t8 === "a" || t8 === "c";
  const drawn = t8 === "b" || t8 === "c";
  const plates = one(q.plate) !== "off";
  const date = sampleDate();
  const sun = sunDay(date.t);
  return (
    <div className={`la ${labFontVars}`} data-lab="a" data-t1={t1} data-t7={t7} data-t8={t8} data-plates={plates ? "on" : "off"}>
      {tune && <Tune />}
      <header className="la-nav">
        <div className="la-wrap la-nav-in">
          <a href="#top" aria-label="Klarable home" className="la-wm"><Wordmark ascender={20} /></a>
          <nav className="la-links" aria-label="Main">
            <a href="#how-it-works">How it works</a>
            <a href="#questions">Questions</a>
            <Link href="/about">About</Link>
          </nav>
          <a className="la-btn la-btn-sm" href={DEMO} data-demo=""><span className="la-dk">Book a 30-minute demo</span><span className="la-mb">Book a demo</span></a>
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
                <a className="la-btn" href={DEMO} data-demo="">Book a 30-minute demo</a>
              </div>
              <p className="la-links2">
                <a className="la-tl la-tl-arrow" href="#sample-report">
                  See a sample daily report
                  <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 2v8M2.5 6.5L6 10l3.5-3.5" /></svg>
                </a>
              </p>
              <p className="la-status">Free sample report, no email needed</p>
            </div>
            <div className="la-hero-art">
              <Sheet sheet="K-01" drawing="Daily site report" date={date} className="la-dk-sheet">
                <HeroStage>
                  <PdfPage1 date={date} seal sealClass="la-seal-late" />
                </HeroStage>
                <div className="la-hero-ground">
                  <FitWall h={20} rows={2} topUnits={8} block={t1 === "b" ? "none" : "awake"} toothed fallback={520} tune={tune} className="la-hero-wall" />
                  {t1 === "b" && <AwakeBlock width={176} className="la-char la-char-d" look={-1} />}
                </div>
              </Sheet>
              <div className="la-hero-crop">
                <PdfPage1 date={date} crop seal sealSize="sm" sealClass="la-seal-late" />
                {t1 === "b" && <AwakeBlock width={124} className="la-char la-char-m" look={-1} />}
                <div className="la-hero-ground-m"><FitWall h={14} rows={1} topUnits={t1 === "b" ? -5 : -3} block={t1 === "b" ? "none" : "awake"} toothed fallback={390} /></div>
              </div>
              <p className="la-method">Sample company and invented data.</p>
            </div>
          </div>
        </section>

        {/* 4. Who it's for */}
        <section className="la-sec" id="who-its-for">
          <div className="la-wrap">
            <h2 className="la-h2">Made for contractors with more than one site.</h2>
            <p className="la-lead">Klarable Field is for contractors and subcontractors in Egypt with work on two or more sites, and for the technical office that keeps their records.</p>
            <ul className="la-trades" aria-label="Trades">
              {TRADES.map(([name, what]) => (
                <li key={name}>{drawn && <TradeArt name={name} />}<b>{name}</b><span>{what}</span></li>
              ))}
              <li className="la-trades-not"><b>One site, and you are there every day?</b><span>A notebook may be enough.</span></li>
            </ul>
            <p className="la-outside">Klarable Field is for contractors in Egypt today. We are not selling in Saudi Arabia or the UAE yet. <a className="la-tl" href="mailto:contact@klarable.com?subject=Klarable%20Field%20outside%20Egypt">Tell us</a> your city and we will write when we do.</p>
          </div>
        </section>

        {/* 5. Showpiece 1: the report, taken apart */}
        <section className="la-sec" id="daily-site-report">
          <div className="la-wrap">
            <div className="la-intro">
              <h2 className="la-h2">What goes into a daily site report.</h2>
              <div>
                <p className="la-lead">A daily site report records one site&apos;s day: the weather, who worked, with what, what got done, any delays, and tomorrow&apos;s plan.</p>
                <p className="la-lead la-lead-2">Some teams call it a daily progress report (DPR), a site diary or a daily construction report. Klarable Field is daily site report software: your engineers fill the report in on site, and you get one PDF per site every evening.</p>
              </div>
            </div>
            <p className="la-instr">Try it: change this sample report, then press Send.</p>
            <Sheet sheet="K-02" drawing="Taken apart" date={date} className="la-sp1" id="try">
              <TakenApart date={date} t5={t5} />
            </Sheet>
            <div className="la-cta-row">
              <a className="la-btn" href={DEMO} data-demo="">Book a 30-minute demo</a>
              <p className="la-cta-note">We will show you this with one of your own sites.</p>
            </div>
          </div>
        </section>

        {/* 6. How it works */}
        <section className="la-sec" id="how-it-works">
          <div className="la-wrap">
            {/* B6.3: the Breitner plate runs full width before the H2. */}
            {plates && <figure className="la-plate la-plate-wide">
              <div className="la-plate-frame">
                <div className="la-plate-crop">
                  <Image src="/lab/a/c08-wheelbarrow-1920.webp" alt="" width={1920} height={1289} sizes="(max-width: 760px) 100vw, 1140px" quality={75} loading="eager" fetchPriority="low" />
                </div>
              </div>
              <figcaption className="la-cap">George Hendrik Breitner, Building site with two workers at a wheelbarrow, c. 1898 to 1914. Rijksmuseum.</figcaption>
            </figure>}
            <div className="la-intro la-how-head">
              <h2 className="la-h2">How a day on site becomes one report by evening.</h2>
              <div>
                <p className="la-lead">With Klarable Field, your site engineer writes things down as they happen and sends one report before the shift ends.</p>
                <p className="la-founders">We built it around the site engineer&apos;s day, so your office gets a report it can use as it is.</p>
              </div>
            </div>
            <Sheet sheet="K-03" drawing="North elevation" date={date} className="la-k03" id="day">
              <DayStage dateShort={date.short} sun={sun} />
            </Sheet>

            <Sheet sheet="K-04" drawing="Issued for information" date={date} className="la-k05" id="issue">
              <div className="la-evening-wrap">
                <div className="la-evening-text">
                  <p className="la-ev-t">{STEP_6}</p>
                  <ul className="la-doubts">
                    <li>Klarable Field records who sent the report, when, and the photos. It does not follow anyone&apos;s location.</li>
                    <li>Keep WhatsApp for talking. Every report is saved to your company&apos;s account, not left on one phone.</li>
                  </ul>
                  <figure className="la-slip" aria-label="Who reads the report">
                    <figcaption>Transmittal</figcaption>
                    <ol>
                      <li><b>Site engineer</b><span>sends it</span></li>
                      <li><b>You</b><span>read it by evening</span></li>
                      <li><b>Technical office</b><span>at month end</span></li>
                    </ol>
                  </figure>
                </div>
                <EveningPdf date={date} />
              </div>
            </Sheet>

          </div>
        </section>

        {/* 7. Which sites have sent: the owner's evening. */}
        <section className="la-sec la-sec-owner" id="owner">
          <div className="la-wrap">
            <div className="la-intro">
              <h2 className="la-h2">See which sites have sent today&apos;s report. Before anyone asks.</h2>
              <p className="la-lead">Klarable Field shows every site&apos;s daily report on one screen, and which sites have not sent yet.</p>
            </div>
            <OwnerPanel date={date} remind={remind} />
          </div>
        </section>

        {/* 8. The record: the wall of days */}
        <section className="la-sec" id="record">
          <div className="la-wrap">
            <div className="la-intro">
              <h2 className="la-h2">Every daily site report, kept by site and date.</h2>
              <div>
                <p className="la-lead">When the consultant asks what happened on site on a day in March, you open that day&apos;s report: who was there, what ran, what stopped, and the photos, as written that evening.</p>
                <p className="la-body">Each report keeps the time it was sent.</p>
              </div>
            </div>
            <Sheet sheet="K-06" drawing="Wall of days" date={date} className="la-k04" id="wall">
              <RecordWall date={date} />
              {hand && <p className="la-pencil" aria-hidden="true">Built one day at a time.</p>}
            </Sheet>
          </div>
        </section>

        {/* 9. Pricing: the price is not set, so the figure is COPY's placeholder. */}
        <section className="la-price" id="pricing">
          <div className="la-wrap">
            <h2 className="la-h2">What it costs, and how it starts.</h2>
            {/* The price is not set (B3). Until it is, one plain line says so; no blank box, no calculator. */}
            <div className="la-price-in">
              <p className="la-lead">One price per site per month, set before launch. Everyone on the site is included.</p>
              <p className="la-price-big">Start with one site. Nobody pays per person.</p>
              <p className="la-price-f">We price by site, the way contractors run their work. Bring the whole site team.</p>
            </div>
            <div className="la-cta-row">
              <a className="la-btn la-btn-inv" href={DEMO} data-demo="">Book a 30-minute demo</a>
            </div>
          </div>
        </section>

        {/* 10. Your reports */}
        <section className="la-sec" id="your-data">
          <div className="la-wrap la-data-grid">
            <div className="la-data-a">
              <h2 className="la-h2">Your daily site reports stay with your company.</h2>
              <p className="la-lead">Your reports belong to your company. Only your people see them, and you can take them all.</p>
              <dl className="la-ledger">
                <div><dt>Not on anyone&apos;s phone</dt><dd>Every report is saved to your company&apos;s account. A lost phone or a new engineer loses nothing.</dd></div>
                <div><dt>Only your people</dt><dd>Each company&apos;s reports are kept apart. Only people you add can open them. We never sell them.</dd></div>
                <div><dt>Take them all, any time</dt><dd>Download every report as a PDF. No fee, no request.</dd></div>
              </dl>
            </div>
            {/* On phones the ledger plate follows the list it illustrates, before the founders. */}
            {plates && <figure className="la-book">
              <Image src="/lab/a/c01-account-book-1280.webp" alt="" width={1280} height={1988} sizes="(max-width: 760px) 100vw, 440px" quality={75} />
              <figcaption className="la-cap">Jules-Edmond-Charles Lachaise, Interior Decorator&apos;s Account Book of Hours Spent, 1846. The Met.</figcaption>
            </figure>}
            <div className="la-data-c">
              <h3 className="la-h3">Who makes Klarable.</h3>
              <p className="la-body">Klarable is a software company in Cairo, founded by Omar Sadek and Mohammed Shoukry. Klarable is new, so we set up every company ourselves. You will know both of us by name.</p>
            </div>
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
            <p className="la-faq-mail">Rather write first? Email <a href="mailto:contact@klarable.com">contact@klarable.com</a>.</p>
          </div>
        </section>

        {/* 12. Close: the signed note on a flat hairline card, then the button. The one wall here is the footer's course. */}
        <section className="la-close" id="book">
          <div className="la-wrap la-close-in">
            <h2 className="la-h2">See it on your own sites.</h2>
            <div className="la-letter">
              <p className="la-note">We will walk you through one sample day, look at how your sites report today, and tell you plainly if Klarable fits.</p>
              {hand ? (
                <div className="la-sign la-sign-hand">
                  <p><i className="la-sig la-sig-a" aria-hidden="true">Omar Sadek</i><span>Omar Sadek, product and engineering</span></p>
                  <p><i className="la-sig la-sig-b" aria-hidden="true">Mohammed Shoukry</i><span>Mohammed Shoukry, customers</span></p>
                </div>
              ) : (
                <p className="la-sign"><span>Omar Sadek, product and engineering</span><span>Mohammed Shoukry, customers</span></p>
              )}
            </div>
            <div className="la-close-act">
              <a className="la-btn" href={DEMO} data-demo="">Book a 30-minute demo</a>
              <a className="la-tl" href="#sample-report">See a sample daily report</a>
            </div>
          </div>
        </section>
      </div>

      <footer className="la-foot">
        <div className="la-wrap">
          <div className="la-foot-cols">
            <p className="la-foot-co">Klarable makes operations software for construction, contracting and trading companies. Klarable Field, for daily site reports, is the first.</p>
            <ul>
              <li><a href="#how-it-works">How it works</a></li>
              <li><a href="#sample-report">Sample daily report</a></li>
              <li><a href="#questions">Questions</a></li>
            </ul>
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><a href="mailto:contact@klarable.com">contact@klarable.com</a></li>
            </ul>
          </div>
          <nav className="la-sheets" aria-label="Drawing set">
            <ol>
              {SHEETS.map((x) => (
                <li key={x.n}><a href={x.href}><span>{x.n}</span>{x.name}</a></li>
              ))}
            </ol>
          </nav>
          <p className="la-foot-note" data-nosnippet="">Mock-ups on this page use a sample company and invented data.</p>
          <div className="la-foot-mark">
            <Wordmark ascender={96} className="la-foot-wm" />
            <div className="la-fcourse">
              <FitWall h={18} rows={0} topUnits={t10 ? -1 : undefined} sky={false} block={t10 ? "drowsy" : "none"} fallback={560} />
              <i className="la-fstring" aria-hidden="true" />
            </div>
          </div>
          <p className="la-foot-line">Built one day at a time.</p>
        </div>
      </footer>
      <DemoDialog />
    </div>
  );
}
