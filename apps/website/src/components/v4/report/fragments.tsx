"use client";

// The white fragments in the field bento (pick 10's card style). Each shows the sample report's own line for that
// field, live from the shared store: change the sample in Try it and the bento above it changes too. Server
// snapshot is the sample, so the server HTML is the finished sample day. Pictures only: aria-hidden; the <dl>
// carries the words.
import type { CSSProperties } from "react";
import { Seal, Sketch, onSiteOf, photoCountOf, sampleDay, testLine, tomorrowLine, useReport, weatherLine, windLine } from "../foundation";
import styles from "./fields.module.css";

const { trades, dayRuler, delays, engineer, sentAt } = sampleDay;

export function ManpowerFragment() {
  const r = useReport();
  const counts = r.parts.manpower.value;
  return (
    <div className={styles.fragment} aria-hidden="true">
      <p className={styles.fragLine}>{onSiteOf(r)} on site</p>
      <ul className={styles.trades}>
        {trades.map((t, i) => (
          <li key={t.key}>
            <span>{t.label}</span>
            <span className={styles.pips}>
              {Array.from({ length: counts[i]! }, (_, k) => (
                <i key={k} />
              ))}
            </span>
            <b>{counts[i]}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function DelaysFragment() {
  const r = useReport();
  const d = r.parts.delays.value;
  const span = dayRuler.to - dayRuler.from;
  const at = (m: number) => `${((m - dayRuler.from) / span) * 100}%`;
  return (
    <div className={styles.fragment} aria-hidden="true">
      <p className={styles.fragLine}>{d.wind ? windLine(r) : testLine()}</p>
      {d.wind && <p className={styles.fragSub}>{testLine()}</p>}
      <div className={styles.ruler}>
        <div className={styles.track} style={{ "--from": at(d.from), "--to": at(d.to) } as CSSProperties} data-wind={d.wind || undefined}>
          <i />
          <b style={{ left: at(delays.test.at) }} />
        </div>
        <div className={styles.ticks}>
          <span>07:00</span>
          <span>18:00</span>
        </div>
      </div>
    </div>
  );
}

/** The day's photos, drawn (the report's own photo fragment drawing): the first three, the count above them. */
export function PhotosFragment() {
  const r = useReport();
  const n = photoCountOf(r);
  return (
    <div className={styles.fragment} aria-hidden="true">
      <p className={styles.fragLine}>
        {n} {n === 1 ? "photo" : "photos"}
      </p>
      <div className={styles.thumbs}>
        {[0, 1, 2].map((i) => (
          <span key={i} className={`${styles.thumb} ${i < n ? "" : styles.thumbOff}`}>
            <Sketch n={i} className={styles.sketch} />
          </span>
        ))}
      </div>
    </div>
  );
}

/** The report's head: the site, the date, and the weather line, which follows the wind toggle in Try it. */
export function SiteFragment({ dateShort }: { dateShort: string }) {
  const r = useReport();
  return (
    <div className={styles.fragment} aria-hidden="true">
      <p className={styles.siteHead}>
        <b>{sampleDay.site}</b>
        <span>{dateShort}</span>
      </p>
      <p className={styles.weather}>
        <span>Weather</span>
        <b>{weatherLine(r)}</b>
      </p>
    </div>
  );
}

export function TomorrowFragment() {
  return (
    <div className={`${styles.fragment} ${styles.ledger}`} aria-hidden="true">
      <p className={styles.ledgerLine}>{tomorrowLine()}</p>
    </div>
  );
}

export function SentFragment() {
  return (
    <div className={`${styles.fragment} ${styles.sentFrag}`} aria-hidden="true">
      <p className={styles.fragLine}>
        <span className={styles.sentBy}>Sent by</span>
        <span className={styles.sentName}>
          {engineer}, {sentAt}
        </span>
      </p>
      <span className={styles.seal}>
        <Seal />
      </span>
    </div>
  );
}
