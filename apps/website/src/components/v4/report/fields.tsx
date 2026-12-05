// The field list (COPY.md 5, PAGE.md 5.3): one <dl> laid out as a bento of 24 px cards in pick 10's style. Six
// fields have a picture, each with its white fragment (drawn inside the <dt>, aria-hidden); Equipment and Work done
// are plain, joined in one card. Every card stands on the same grid lines: thirds on desktop (rows one and two),
// halves on tablets. Phones: the same cards as a horizontal swipe, so the fragments travel too.
import type { ReactNode } from "react";
import { text } from "../foundation";
import { FIELDS, type FieldKey } from "./copy";
import { DelaysFragment, ManpowerFragment, PhotosFragment, SentFragment, SiteFragment, TomorrowFragment } from "./fragments";
import styles from "./fields.module.css";

export function Fields({ dateShort }: { dateShort: string }) {
  const fragment: Partial<Record<FieldKey, ReactNode>> = {
    site: <SiteFragment dateShort={dateShort} />,
    manpower: <ManpowerFragment />,
    delays: <DelaysFragment />,
    photos: <PhotosFragment />,
    tomorrow: <TomorrowFragment />,
    sent: <SentFragment />,
  };
  return (
    <dl className={styles.bento}>
      {FIELDS.map((f) => {
        const frag = fragment[f.key];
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
  );
}
