import Image from "next/image";
import { BOOK_HREF } from "./book";
import { CALL } from "./chrome";
import { ReportSheet } from "./report-sheet";
import type { SampleDate } from "./sample-day";
import { AwakeBlock } from "./crew";
import { TradeDrawing } from "./trade-drawings";
import { HeroWall } from "./wall";

export function Hero({ date, confirm, character = false }: { date: SampleDate; confirm: boolean; character?: boolean }) {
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
            <a href={BOOK_HREF} data-book="" className="lc-btn lc-press">
              Book a 30-minute demo
            </a>
            {confirm && <span className="lc-btn lc-btn-ghost lc-hide-sm lc-placeholder-btn">{CALL}</span>}
          </div>
          <p className="lc-links">
            <a href="#try-it">See a sample daily report</a>
            {confirm && (
              <span className="lc-show-sm">
                {" · "}
                <span className="lc-placeholder">{CALL}</span>
              </span>
            )}
          </p>
          <p className="lc-status">Free sample report, no email needed</p>
        </div>
        <div className="lc-hero-pdf">
          <ReportSheet date={date} className="lc-hide-sm lc-sheet-hero" />
          <ReportSheet date={date} crop className="lc-show-sm" />
          {character && (
            <div className="lc-hero-char">
              <div className="lc-hide-sm">
                <AwakeBlock width={168} look={-1} className="lc-alive" />
              </div>
              <div className="lc-show-sm">
                <AwakeBlock width={96} look={-1} className="lc-alive" />
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="lc-container lc-hero-wallrow">
        <div className="lc-wall-anchor">
          <HeroWall half={1700} unit={56} className="lc-hide-sm" />
          <HeroWall half={700} unit={46} className="lc-show-sm" />
        </div>
      </div>
      <div className="lc-container lc-hero-under">
        <p className="lc-risk">Start with one site. Nobody pays per person.</p>
        <p className="lc-method lc-mono">Sample company and invented data.</p>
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

export function Who({ drawn = false }: { drawn?: boolean }) {
  return (
    <section className="lc-section" id="who-its-for" aria-labelledby="lc-who">
      <div className="lc-container">
        <h2 id="lc-who" className="lc-h2">
          Made for contractors with more than one site.
        </h2>
        <p className="lc-lead">Klarable Field is for contractors and subcontractors in Egypt with work on two or more sites, and for the technical office that keeps their records.</p>
        <div className="lc-bento">
          <figure className="lc-bento-art">
            <div className="lc-bento-img">
              <Image
                src="/lab/c/heliopolis-1934-1280.webp"
                alt="Sharia Masr in Heliopolis, Cairo, in 1934: a wide new avenue lined with arcaded buildings."
                width={1280}
                height={804}
                sizes="(max-width: 760px) 100vw, 600px"
              />
            </div>
            <figcaption className="lc-stamp">American Colony Photo Dept., Heliopolis, Sharia Masr, 1934. Library of Congress.</figcaption>
          </figure>
          <ul className="lc-trades" aria-label="Trades">
            {TRADES.map(([name, line]) => (
              <li key={name} className={drawn ? "lc-trade-drawn" : undefined}>
                {drawn && <TradeDrawing trade={name} />}
                <b>{name}</b>
                <span>{line}</span>
              </li>
            ))}
            <li className="lc-trades-note">
              <span>One site, and you are there every day? A notebook may be enough.</span>
            </li>
          </ul>
        </div>
        <p className="lc-who-note">
          Klarable Field is for contractors in Egypt today. We are not selling in Saudi Arabia or the UAE yet.{" "}
          <a href="mailto:contact@klarable.com?subject=Klarable%20Field%20outside%20Egypt">Tell us your city</a> and we will write when we do.
        </p>
      </div>
    </section>
  );
}
