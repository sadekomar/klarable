"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { PdfPage1, SKETCH_NAMES, Sketch } from "./parts";
import { delayLine, equipOn, lines, onSite, photoCount, tomorrowLine, useReport, workOn } from "./report";
import { COMPANY, ENGINEER, SENT, SITE, TEST_FAIL, TRADES, hhmm, type SampleDate } from "./sample-day";

// The evening PDF, all three pages, as a small stack of paper. Pick a page from the register and it comes to the
// front. The pages behind are blank paper edges, so nothing half-hidden peeks out. Built from the shared report,
// so an edit made in sheet K-02 is in tonight's PDF too.

const PAGES = [["Summary", "Summary"], ["Work and delays", "Work"], ["Photos and tomorrow", "Photos"]] as const;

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

export function EveningPdf({ date }: { date: SampleDate }) {
  const r = useReport();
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
    <PdfPage1 key="1" date={date} seal lines={lines(r)} className="la-epage" />,
    <Page key="2" n={2} date={date}>
      <p className="la-eh">Manpower, by trade</p>
      <table className="la-etable">
        <tbody>
          {TRADES.map((t, i) => <tr key={t.key}><td>{t.label}</td><td>{r.trades[i]}</td></tr>)}
          <tr className="is-total"><td>On site</td><td>{onSite(r)}</td></tr>
        </tbody>
      </table>
      <p className="la-eh">Equipment</p>
      <p className="la-ep">{equipOn(r).join(" · ") || "No machines on site"}</p>
      <p className="la-eh">Work done</p>
      <ul className="la-elist">{workOn(r).map((w) => <li key={w}>{w}</li>)}</ul>
      <p className="la-eh">Delays</p>
      <div className="la-eruler" aria-hidden="true">
        {r.wind && <i style={{ left: `${pct(r.delayFrom)}%`, width: `${pct(r.delayTo) - pct(r.delayFrom)}%` }} />}
        <b style={{ left: `${pct(TEST_FAIL.at)}%` }} />
      </div>
      <div className="la-eruler-l" aria-hidden="true"><span>07:00</span><span>18:00</span></div>
      <ul className="la-elist">
        {r.wind && <li>{delayLine(r)}</li>}
        <li>{hhmm(TEST_FAIL.at)} {TEST_FAIL.text}</li>
      </ul>
    </Page>,
    <Page key="3" n={3} date={date}>
      <p className="la-eh">Photos, {photoCount(r)}</p>
      <div className="la-ephotos">{r.photos.map((on, i) => (on ? <i key={i} title={SKETCH_NAMES[i % SKETCH_NAMES.length]}><Sketch n={i} /><span>{i + 1}</span></i> : null))}</div>
      <p className="la-eh">Tomorrow</p>
      <p className="la-ep">{tomorrowLine(r)}</p>
      <div className="la-esign">
        <span>Sent by</span>
        <b>{ENGINEER}</b>
        <span>{SITE} · {date.long} · {SENT}</span>
      </div>
    </Page>,
  ];

  return (
    <div className="la-evening" id="sample-report">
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
        {PAGES.map(([name, short], i) => (
          <li key={name}>
            <button type="button" aria-current={i === cur ? "page" : undefined} onClick={() => setCur(i)} aria-label={`Page ${i + 1}, ${name.toLowerCase()}`}>
              <span>{i + 1}</span><em className="la-dk">{name}</em><em className="la-mb">{short}</em>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
