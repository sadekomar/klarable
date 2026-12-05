// Section 6, the record (PAGE.md 5.6, COPY.md 8, pick 8). Four dated records, oldest first: three photographs of
// building sites on stamp plates, then the 2026 card (the sample report as the record keeps it). Under them, the month
// wall: one unit per working day of Tower B, one course per month, today's unit light blue. Words and photographs are
// server HTML; the card (it reads the shared report) and the wall (it lays its last months once) are small islands.
import Image from "next/image";
import { ART, Section, Stamp, months, sampleDate, text } from "../foundation";
import { RECORD } from "./copy";
import { MonthWall } from "./month-wall";
import { RecordCard } from "./record-card";
import styles from "./record.module.css";

const PLATES = [
  {
    art: ART.talbot,
    year: "1844",
    focus: "50% 50%",
    alt: "Nelson's Column in Trafalgar Square under construction, with timber scaffolding around its base.",
  },
  {
    art: ART.woolworth,
    year: "1912",
    focus: "50% 38%",
    alt: "The Woolworth Building's steel frame rising above lower Manhattan.",
  },
  {
    art: ART.rizzuto,
    year: "1959",
    // Recropped wide, so the tower, the crane and its hook, the spire and the building edge all read at thumbnail size.
    file: { src: "/v4/sites/rizzuto-1959-crane-1040.webp", width: 1040, height: 780 },
    focus: "50% 50%",
    alt: "Construction cranes beside a tall building in New York.",
  },
] as const;

export function Record() {
  // Computed once on the server and handed to the islands, so hydration never meets a different day.
  const date = sampleDate();
  const kept = months(date.t);
  return (
    <Section id="record" labelledBy="record-h">
      <h2 id="record-h" className={text.h2}>
        {RECORD.h2}
      </h2>
      <div className={styles.intro}>
        <p className={text.lead}>{RECORD.lead}</p>
        <p className={`${text.body} ${styles.line1}`}>{RECORD.line1}</p>
      </div>

      <ol className={styles.plates}>
        {PLATES.map((p) => {
          const file = "file" in p ? p.file : p.art.files[0];
          return (
            <li key={p.year} className={styles.plate}>
              <div className={styles.photo}>
                <Image
                  src={file.src}
                  alt={p.alt}
                  width={file.width}
                  height={file.height}
                  sizes="(max-width: 767.98px) 33vw, 282px"
                  quality={75}
                  loading="lazy"
                  style={{ objectPosition: p.focus }}
                />
              </div>
              <span className={styles.year}>{p.year}</span>
              <Stamp className={styles.credit}>{p.art.credit}</Stamp>
            </li>
          );
        })}
        {/* On phones the three credits share one plate under the thumbnails (PAGE.md 5.6). */}
        <li className={styles.credits}>
          <Stamp>
            {PLATES.map((p) => (
              <span key={p.year}>
                <span className={styles.creditYear}>{p.year}</span> {p.art.credit}
              </span>
            ))}
          </Stamp>
        </li>
        <li className={`${styles.plate} ${styles.plateCard}`}>
          <RecordCard date={date} />
          <span className={styles.year}>{date.year}</span>
          <Stamp className={styles.cardStamp}>{RECORD.sample}</Stamp>
          {/* On phones the year and the sample note fold into one line under the card. */}
          <span className={styles.cardFoot}>
            {date.year}. {RECORD.sample}
          </span>
        </li>
      </ol>
      <MonthWall months={kept} date={date} />
    </Section>
  );
}
