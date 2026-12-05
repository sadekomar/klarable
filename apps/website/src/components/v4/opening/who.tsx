// Who it's for `#who-its-for` (PAGE.md 5.2, COPY.md 4). H2 and lead; the Heliopolis photo as a wide band across the
// column, its archive credit under it as a quiet caption; the five trades in one row of panels with the not-for
// line last; the Egypt line; band 2 (three courses, the third laid as it arrives). No crew, no CTA. Phone: the photo
// at 2.6 : 1, its caption under it, the trades as rows.
//
// The credit is an archive record, like the Lachaise ledger later on the page: the photographer, place and year,
// and the Library of Congress item. No seal: the round ink seal means "sent" and belongs to the report alone.
import { ART, Plate, Section, WallBand, text } from "../foundation";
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
      <figure className={styles.photo}>
        <Plate
          src={photo.src}
          width={photo.width}
          height={photo.height}
          sizes="(max-width: 767.98px) calc(100vw - 32px), (max-width: 1263px) calc(100vw - 64px), 1200px"
          ratio={2.6}
          phoneRatio={2.6}
          focus="50% 64%"
        />
        <figcaption className={styles.caption}>
          {ART.heliopolis.credit}{" "}
          <a href={ART.heliopolis.link} className={styles.itemLink}>
            {ITEM}
          </a>
        </figcaption>
      </figure>
      <Trades />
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
