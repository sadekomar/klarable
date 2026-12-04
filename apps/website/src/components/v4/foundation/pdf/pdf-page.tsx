// <PdfPage>: one page of the evening PDF, drawn from a Report (PAGE.md 10.3). Pure render, server-safe. Used by the
// hero (page 1, still) and the stack in How it works (pages 1 to 3). The record's 2026 card is not a PDF page.
// Ported from lab A (parts.tsx PdfPage1 and Seal, evening-pdf.tsx pages 2 and 3). Every size scales with `width`
// (designed at 340 px), so the page reads the same at 240, 340 or 400 px.
import type { CSSProperties, ReactNode } from "react";
import { SAMPLE_REPORT, equipmentOn, lines, onSiteOf, photoCountOf, testLine, tomorrowLine, windLine, type Report } from "../report";
import { company, dayRuler, delays, engineer, pdfLabel, sampleDate, sentAt, site, trades, work, type SampleDate } from "../sample-day";
import { Sketch, sketchName } from "./sketch";
import styles from "./pdf.module.css";

export const PDF_BASE_WIDTH = 340;
export const PDF_RATIO = 1.414; // A4

export type PdfPageProps = {
  page: 1 | 2 | 3;
  /** Defaults to the finished sample report (sent at 17:42). */
  report?: Report;
  /** "top": only the head of the page, clipped to `cropHeight` (the hero on phones). */
  crop?: "top";
  /** px; with crop="top". Defaults to 0.96 x width. */
  cropHeight?: number;
  width: number;
  /** Pass the date from a server component so server and client agree; defaults to sampleDate(). */
  date?: SampleDate;
  /** The "Sent 17:42" seal on page 1 (default: when the report is sent). */
  seal?: boolean;
  className?: string;
  /** Accessible name for page 1 (default: COPY.md 1.4's PDF name). Pages 2 and 3 are aria-hidden pictures. */
  label?: string;
};

const ROW_NAMES = ["Weather", "Manpower", "Equipment", "Work done", "Delays", "Photos", "Tomorrow"] as const;
const ROW_KEYS = ["weather", "manpower", "equipment", "work", "delays", "photos", "tomorrow"] as const;

export function PdfPage({ page, report = SAMPLE_REPORT, crop, cropHeight, width, date: dateProp, seal, className = "", label }: PdfPageProps) {
  const date = dateProp ?? sampleDate();
  const s = width / PDF_BASE_WIDTH;
  const style = {
    "--s": s,
    width,
    minHeight: crop ? undefined : Math.round(width * PDF_RATIO),
    height: crop ? (cropHeight ?? Math.round(width * 0.96)) : undefined,
  } as CSSProperties;
  const showSeal = seal ?? report.sent !== null;
  const a11y =
    page === 1
      ? ({ role: "img", "aria-label": label ?? pdfLabel(date) } as const)
      : ({ "aria-hidden": true } as const);

  return (
    <div className={`${styles.pdf} ${crop ? styles.crop : ""} ${className}`} style={style} data-page={page} data-nosnippet="" {...a11y}>
      <Head date={date} />
      {page === 1 && <Page1 report={report} date={date} seal={showSeal} />}
      {page === 2 && <Page2 report={report} />}
      {page === 3 && <Page3 report={report} date={date} />}
      <div className={styles.foot} data-row="foot">
        <span>
          Sent by {engineer}, {sentAt}
        </span>
        <span>Page {page} of 3</span>
      </div>
    </div>
  );
}

function Head({ date }: { date: SampleDate }) {
  return (
    <div className={styles.head} data-row="head">
      <div>
        <span className={styles.co}>{company}</span>
        <b className={styles.title}>Daily site report</b>
      </div>
      <span className={styles.meta}>{date.short}</span>
    </div>
  );
}

/** The seal: "Sent" over the time. */
export function Seal({ className = "" }: { className?: string }) {
  return (
    <span className={`${styles.seal} ${className}`} aria-hidden="true">
      <span>Sent</span>
      <b>{sentAt}</b>
    </span>
  );
}

function Page1({ report, date, seal }: { report: Report; date: SampleDate; seal: boolean }) {
  const ls = lines(report);
  return (
    <>
      <div className={styles.site} data-row="site">
        <b>{site}</b>
        <span>{date.long}</span>
        <span className={styles.sent}>
          Sent by {engineer}, {sentAt}
        </span>
        {seal && (
          <i className={styles.sealbox} data-row="seal">
            <Seal />
          </i>
        )}
      </div>
      <dl className={styles.rows}>
        {ls.map((l, i) => (
          <div className={styles.row} data-row={ROW_KEYS[i]} key={ROW_KEYS[i]}>
            <dt>{ROW_NAMES[i]}</dt>
            {i === 5 ? (
              <dd className={styles.photos}>
                {Array.from({ length: Math.min(4, Number(l.main)) }, (_, k) => (
                  <Sketch n={k} className={styles.thumb} key={k} />
                ))}
                <em>{l.main}</em>
              </dd>
            ) : (
              <dd>
                {l.main}
                {l.sub && <span>{l.sub}</span>}
              </dd>
            )}
          </div>
        ))}
      </dl>
    </>
  );
}

function Body({ children }: { children: ReactNode }) {
  return <div className={styles.body}>{children}</div>;
}

function Page2({ report }: { report: Report }) {
  const pct = (m: number) => ((m - dayRuler.from) / (dayRuler.to - dayRuler.from)) * 100;
  const d = report.parts.delays.value;
  return (
    <Body>
      <p className={styles.h}>Manpower, by trade</p>
      <table className={styles.table}>
        <tbody>
          {trades.map((t, i) => (
            <tr key={t.key}>
              <td>{t.label}</td>
              <td>{report.parts.manpower.value[i]}</td>
            </tr>
          ))}
          <tr className={styles.total}>
            <td>On site</td>
            <td>{onSiteOf(report)}</td>
          </tr>
        </tbody>
      </table>
      <p className={styles.h}>Equipment</p>
      <p className={styles.p}>{equipmentOn(report).join(" · ") || "No machines on site"}</p>
      <p className={styles.h}>Work done</p>
      <ul className={styles.list}>
        {work.map((w) => (
          <li key={w}>{w}</li>
        ))}
      </ul>
      <p className={styles.h}>Delays</p>
      <div className={styles.ruler} data-row="timeline">
        {d.wind && <i style={{ left: `${pct(d.from)}%`, width: `${pct(d.to) - pct(d.from)}%` }} />}
        <b style={{ left: `${pct(delays.test.at)}%` }} />
      </div>
      <div className={styles.rulerLabels}>
        <span>07:00</span>
        <span>18:00</span>
      </div>
      <ul className={styles.list}>
        {d.wind && <li>{windLine(report)}</li>}
        <li>{testLine()}</li>
      </ul>
    </Body>
  );
}

function Page3({ report, date }: { report: Report; date: SampleDate }) {
  const n = photoCountOf(report);
  return (
    <Body>
      <p className={styles.h}>Photos, {n}</p>
      <div className={styles.grid}>
        {Array.from({ length: n }, (_, i) => (
          <i key={i} title={sketchName(i)}>
            <Sketch n={i} />
            <span>{i + 1}</span>
          </i>
        ))}
      </div>
      <p className={styles.h}>Tomorrow</p>
      <p className={styles.p}>{tomorrowLine()}</p>
      <div className={styles.sign} data-row="sign">
        <span>Sent by</span>
        <b>{engineer}</b>
        <span>
          {site} · {date.long} · {sentAt}
        </span>
      </div>
    </Body>
  );
}
