// The field list (COPY.md 5, PAGE.md 5.3). Desktop: one <dl> laid out as a bento of 24 px cards in pick 10's style,
// the five fields that have a picture each with its white fragment (drawn inside the <dt>, aria-hidden), the other
// three plain in one card. Phones: the same terms as <details> rows in two columns, each term the summary and its
// description inside, so every word stays in the HTML (PAGE.md 7, cut 4).
import type { ReactNode } from "react";
import { text } from "../foundation";
import { FIELDS, type FieldKey } from "./copy";
import { DelaysFragment, ManpowerFragment, PhotosFragment, SentFragment, TomorrowFragment } from "./fragments";
import styles from "./fields.module.css";

const FRAGMENT: Partial<Record<FieldKey, ReactNode>> = {
  manpower: <ManpowerFragment />,
  delays: <DelaysFragment />,
  photos: <PhotosFragment />,
  tomorrow: <TomorrowFragment />,
  sent: <SentFragment />,
};

export function Fields() {
  return (
    <>
      <dl className={styles.bento}>
        {FIELDS.map((f) => {
          const frag = FRAGMENT[f.key];
          return (
            <div key={f.key} className={frag ? styles.card : styles.plain} data-field={f.key}>
              <dt>
                {frag && <span className={styles.stage}>{frag}</span>}
                <span className={`${text.h3} ${styles.term}`}>{f.term}</span>
              </dt>
              <dd className={styles.desc}>{f.text}</dd>
            </div>
          );
        })}
      </dl>

      <div className={styles.rows}>
        {FIELDS.map((f) => (
          <details key={f.key} className={styles.row}>
            <summary>
              <span>{f.term}</span>
              <svg viewBox="0 0 12 12" aria-hidden="true">
                <path d="M3 4.5 6 7.5 9 4.5" />
              </svg>
            </summary>
            <p>{f.text}</p>
          </details>
        ))}
      </div>
    </>
  );
}
