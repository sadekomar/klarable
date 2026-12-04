"use client";

// The 2026 record (pick 8's three-row card): Tower B's sample report as the record keeps it. Not the PDF sheet
// (PAGE.md 0.3). It reads the shared report, so what the visitor changed in Try it is what is kept here.
import { equipmentOn, onSiteOf, sampleDay, testLine, useReport, windLine, type SampleDate } from "../foundation";
import styles from "./record.module.css";

export function RecordCard({ date }: { date: SampleDate }) {
  const r = useReport();
  const eq = equipmentOn(r);
  const rows = [
    { term: "Manpower", value: `${onSiteOf(r)} on site` },
    // Each machine on its own line, whole.
    {
      term: "Equipment",
      value: eq.length ? eq.map((m) => <span key={m}>{m}</span>) : "No machines on site",
    },
    {
      term: "Delays",
      value: r.parts.delays.value.wind ? windLine(r) : testLine(),
    },
  ];
  return (
    <div className={styles.card} data-nosnippet="">
      <div className={styles.cardPaper}>
        <p className={styles.cardSite}>{sampleDay.site}</p>
        <div className={styles.cardMeta}>
          <p className={styles.cardDate}>{date.short}</p>
          <p className={styles.cardSent}>
            Sent by {sampleDay.engineer}, {sampleDay.sentAt}
          </p>
        </div>
        <dl className={styles.cardRows}>
          {rows.map((row) => (
            <div key={row.term}>
              <dt>{row.term}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
