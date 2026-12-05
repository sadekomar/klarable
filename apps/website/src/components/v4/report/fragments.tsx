"use client";

// The white fragments in the field bento (pick 10's card style). Each shows the sample report's own line for that
// field, live from the shared store: change the sample in Try it and the bento above it changes too. Server
// snapshot is the sample, so the server HTML is the finished sample day. Pictures only: aria-hidden; the <dl>
// carries the words.
import Image from "next/image";
import type { CSSProperties } from "react";
import { ART, Seal, onSiteOf, photoCountOf, sampleDay, testLine, tomorrowLine, useReport, windLine } from "../foundation";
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

/** The archival site photographs (credited on /v4/credits), as the report's thumbnails. */
const THUMBS = [ART.talbot, ART.woolworth, ART.rizzuto].map((a) => a.files[a.files.length - 1]!);

export function PhotosFragment() {
  const r = useReport();
  const n = photoCountOf(r);
  return (
    <div className={styles.fragment} aria-hidden="true">
      <p className={styles.fragLine}>
        {n} {n === 1 ? "photo" : "photos"}
      </p>
      <div className={styles.thumbs}>
        {THUMBS.map((f, i) => (
          <Image key={f.src} src={f.src} alt="" width={f.width} height={f.height} sizes="96px" className={`${styles.thumb} ${i < n ? "" : styles.thumbOff}`} />
        ))}
      </div>
      <p className={styles.fragSub}>{sampleDay.site}</p>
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
