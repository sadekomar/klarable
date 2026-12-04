import { CALL } from "./chrome";
import { ReportSheet } from "./report-sheet";
import type { SampleDate } from "./sample-day";
import { HeroWall } from "./wall";

export function Hero({ date, confirm }: { date: SampleDate; confirm: boolean }) {
  return (
    <section className="lc-hero" id="top" aria-labelledby="lc-h1">
      <div className="lc-container lc-hero-grid">
        <div className="lc-hero-text">
          <h1 id="lc-h1" className="lc-h1">
            Your site engineers send the daily report. You read it by evening.
          </h1>
          <p className="lc-sub">
            Klarable Field is a daily site report app for construction and contracting companies. Your site engineers fill it in on their phones: manpower, equipment, work done, delays and photos. You get one PDF per site, with the engineer&apos;s name and send time on it.
          </p>
          <div className="lc-actions">
            <a href="#book" className="lc-btn lc-press">
              Book a 30-minute demo
            </a>
            {confirm && (
              <a href="#book" className="lc-btn lc-btn-ghost lc-press lc-hide-sm">
                {CALL}
              </a>
            )}
          </div>
          <p className="lc-links">
            <a href="#try-it">See a sample daily report</a>
            {confirm && (
              <span className="lc-show-sm">
                {" · "}
                <a href="#book">{CALL}</a>
              </span>
            )}
          </p>
          <p className="lc-status">Free sample report, no email needed</p>
        </div>
        <div className="lc-hero-pdf">
          <ReportSheet date={date} className="lc-hide-sm lc-sheet-hero" />
          <ReportSheet date={date} crop className="lc-show-sm" />
        </div>
      </div>
      <div className="lc-container lc-hero-wallrow">
        <div className="lc-wall-anchor">
          <HeroWall half={1700} unit={56} className="lc-hide-sm" />
          <HeroWall half={700} unit={46} className="lc-show-sm" />
        </div>
      </div>
      <div className="lc-container lc-hero-under">
        <p className="lc-method">Sample company and invented data.</p>
        <p className="lc-risk">Start with one site. Nobody pays per person.</p>
      </div>
    </section>
  );
}

const TRADES = [
  ["General contracting", "blockwork, pours, cranes"],
  ["MEP", "pipework and ductwork done, pressure tests"],
  ["Aluminium and facades", "panels installed by elevation and floor, brackets, sealant, access"],
  ["Finishing", "plaster, tiles"],
  ["Steel structures", "erection, bolting"],
] as const;

export function Who() {
  return (
    <section className="lc-section" id="who-its-for" aria-labelledby="lc-who">
      <div className="lc-container">
        <h2 id="lc-who" className="lc-h2">
          Made for contractors with more than one site.
        </h2>
        <p className="lc-lead">Klarable Field is for contractors and subcontractors in Egypt with work on two or more sites, and for the technical office that keeps their records.</p>
        <ul className="lc-trades" aria-label="Trades">
          {TRADES.map(([name, line]) => (
            <li key={name}>
              <b>{name}</b>
              <span>{line}</span>
            </li>
          ))}
        </ul>
        <div className="lc-who-notes">
          <p>One site, and you are there every day? A notebook may be enough.</p>
          <p>
            Klarable Field is for contractors in Egypt today. We are not selling in Saudi Arabia or the UAE yet.{" "}
            <a href="mailto:contact@klarable.com?subject=Klarable%20Field%20outside%20Egypt">Tell us your city</a> and we will write when we do.
          </p>
        </div>
      </div>
    </section>
  );
}
