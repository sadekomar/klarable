"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { SKETCH_NAMES, Sketch } from "./parts";
import { COMPANY, DELAY, ENGINEER, EQUIPMENT, ON_SITE, PHOTOS, SENT, SITE, TEST_FAIL, TOMORROW, TRADES, WORK, hhmm, type SampleDate } from "./sample-day";

// The evening PDF, all three pages, as a small stack of paper. Pick a page from the register and it comes to the
// front. The pages behind are blank paper edges, so nothing half-hidden peeks out.

const PAGES = ["Summary", "Work and delays", "Photos and tomorrow"] as const;

function Page({ n, date, children }: { n: number; date: SampleDate; children: ReactNode }) {
  return (
    <div className="la-pdf la-epage">
      <div className="la-phead">
        <div><span className="la-pco">{COMPANY}</span><b className="la-ptitle">Daily site report</b></div>
        <span className="la-pmeta">{date.short}</span>
      </div>
      <div className="la-ebody">{children}</div>
      <div className="la-pfoot"><span>Sent by {ENGINEER}, {SENT}</span><span>Page {n} of 3</span></div>
    </div>
  );
}

export function EveningPdf({ date, page1 }: { date: SampleDate; page1: ReactNode }) {
  const [cur, setCur] = useState(0);
  const pager = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const ol = pager.current;
    if (!ol || ol.scrollWidth <= ol.clientWidth) return;
    const b = ol.querySelectorAll("button")[cur] as HTMLElement | undefined;
    if (b) ol.scrollTo({ left: Math.max(0, b.offsetLeft - ol.offsetLeft - 12), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [cur]);
  const a = 7 * 60, b = 18 * 60, pct = (m: number) => ((m - a) / (b - a)) * 100;

  const pages = [
    page1,
    <Page key="2" n={2} date={date}>
      <p className="la-eh">Manpower, by trade</p>
      <table className="la-etable">
        <tbody>
          {TRADES.map((t) => <tr key={t.key}><td>{t.label}</td><td>{t.count}</td></tr>)}
          <tr className="is-total"><td>On site</td><td>{ON_SITE}</td></tr>
        </tbody>
      </table>
      <p className="la-eh">Equipment</p>
      <p className="la-ep">{EQUIPMENT.join(" · ")}</p>
      <p className="la-eh">Work done</p>
      <ul className="la-elist">{WORK.map((w) => <li key={w}>{w}</li>)}</ul>
      <p className="la-eh">Delays</p>
      <div className="la-eruler" aria-hidden="true">
        <i style={{ left: `${pct(DELAY.from)}%`, width: `${pct(DELAY.to) - pct(DELAY.from)}%` }} />
        <b style={{ left: `${pct(TEST_FAIL.at)}%` }} />
      </div>
      <div className="la-eruler-l" aria-hidden="true"><span>07:00</span><span>18:00</span></div>
      <ul className="la-elist">
        <li>{DELAY.what}, {hhmm(DELAY.from)} to {hhmm(DELAY.to)}</li>
        <li>{hhmm(TEST_FAIL.at)} {TEST_FAIL.text}</li>
      </ul>
    </Page>,
    <Page key="3" n={3} date={date}>
      <p className="la-eh">Photos, {PHOTOS}</p>
      <div className="la-ephotos">{Array.from({ length: PHOTOS }, (_, i) => <i key={i} title={SKETCH_NAMES[i % SKETCH_NAMES.length]}><Sketch n={i} /><span>{i + 1}</span></i>)}</div>
      <p className="la-eh">Tomorrow</p>
      <p className="la-ep">{TOMORROW.what}, {hhmm(TOMORROW.at)}. {TOMORROW.pump}</p>
      <div className="la-esign">
        <span>Sent by</span>
        <b>{ENGINEER}</b>
        <span>{SITE} · {date.long} · {SENT}</span>
      </div>
    </Page>,
  ];

  return (
    <div className="la-evening">
      <div className="la-estack" role="group" aria-label={`Sample PDF, page ${cur + 1} of 3`}>
        {pages.map((p, i) => {
          const rank = (i - cur + 3) % 3;
          return (
            <div key={i} className="la-esheet" data-rank={rank} onClick={() => setCur(i)} aria-hidden={rank !== 0}>
              {rank === 0 ? p : <div className="la-pdf la-epage la-blank" />}
            </div>
          );
        })}
      </div>
      <ol className="la-epager" ref={pager} aria-label="Pages of the sample PDF">
        {PAGES.map((name, i) => (
          <li key={name}>
            <button type="button" aria-current={i === cur ? "page" : undefined} onClick={() => setCur(i)}>
              <span>{i + 1}</span>{name}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
