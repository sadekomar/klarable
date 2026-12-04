// Who it's for `#who-its-for` (PAGE.md 5.2, COPY.md 4). H2 and lead; a 7 / 5 bento: the Heliopolis photo and the
// five trades as panels with the not-for line last, both ending on one line; the Egypt line; band 2 (three courses,
// the third laid as it arrives). No crew, no CTA. Phone: the photo at 2.4 : 1, its card under it, the trades as rows.
//
// The photo's credit is an archive record, like the Lachaise ledger later on the page: a catalogue card on the
// stamp plate, pinned inside the photo's corner on desktop, with the Library of Congress item number and a small
// ink stamp of the street and year, the same round seal the report's "Sent" wears. Records have always been kept.
import { ART, Plate, Section, Stamp, WallBand, text } from "../foundation";
import { WHO } from "./copy";
import { Trades } from "./trades";
import styles from "./who.module.css";

const ITEM = ART.heliopolis.link.replace(/^https:\/\/www\./, "").replace(/\/$/, "");

export function Who() {
  const photo = ART.heliopolis.files[0];
  return (
    <Section id="who-its-for" labelledBy="who-h" end="band" className={styles.who}>
      <h2 id="who-h" className={text.h2}>
        {WHO.h2}
      </h2>
      <p className={`${text.lead} ${styles.lead}`}>{WHO.lead}</p>
      <div className={styles.bento}>
        <div className={styles.photo}>
          <Plate
            src={photo.src}
            width={photo.width}
            height={photo.height}
            sizes="(max-width: 767.98px) calc(100vw - 32px), (max-width: 1263px) 58vw, 690px"
            ratio={3 / 2}
            phoneRatio={2.4}
            focus="50% 62%"
          />
          <Stamp className={styles.card}>
            <span className={styles.credit}>{ART.heliopolis.credit}</span>
            <span className={styles.item}>
              <a href={ART.heliopolis.link} className={styles.itemLink}>
                {ITEM}
              </a>
            </span>
            <span className={styles.mark} aria-hidden="true">
              <span>Sharia Masr</span>
              <b>1934</b>
            </span>
          </Stamp>
        </div>
        <Trades />
      </div>
      <p className={styles.egypt}>
        {WHO.egypt.before}
        <a className={styles.link} href={WHO.egypt.href}>
          {WHO.egypt.link}
        </a>
        {WHO.egypt.after}
      </p>
      <div className={styles.bandGap} />
      <WallBand id="who" />
    </Section>
  );
}
