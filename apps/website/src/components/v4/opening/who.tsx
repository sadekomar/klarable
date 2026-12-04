// Who it's for `#who-its-for` (PAGE.md 5.2, COPY.md 4). H2 and lead; a 7 / 5 bento: the Heliopolis photo with its
// stamp plate, and the five trades as panels with the not-for line last; the Egypt line; band 2 (three courses,
// the third laid as it arrives). No crew, no CTA. Phone: the photo at 2.4 : 1, the trades as <details> rows.
import { ART, Plate, Section, WallBand, text } from "../foundation";
import { WHO } from "./copy";
import { Trades } from "./trades";
import styles from "./who.module.css";

export function Who() {
  const photo = ART.heliopolis.files[0];
  return (
    <Section id="who-its-for" labelledBy="who-h" end="band" className={styles.who}>
      <h2 id="who-h" className={text.h2}>
        {WHO.h2}
      </h2>
      <p className={`${text.lead} ${styles.lead}`}>{WHO.lead}</p>
      <div className={styles.bento}>
        <Plate
          className={styles.photo}
          src={photo.src}
          width={photo.width}
          height={photo.height}
          sizes="(max-width: 767.98px) calc(100vw - 32px), (max-width: 1263px) 58vw, 690px"
          ratio={3 / 2}
          phoneRatio={2.4}
          focus="50% 62%"
          credit={ART.heliopolis.credit}
        />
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
