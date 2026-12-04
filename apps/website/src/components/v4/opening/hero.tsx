// The hero `#top` (PAGE.md 5.1, COPY.md 1.4, frames/hero.png). Headline left, the evening PDF's page 1 right and
// the largest object on the screen, standing on band 1; the four crew small on the band under the headline, eyes
// on the PDF. Phone: the PDF's top as a crop on the band, the Closer beside it.
//
// Server HTML holds everything a reader needs; the client islands only add life: the crew's gaze target and, while
// the pointer reads a row of the PDF, the nearest member looking at that row (crewBus "look").
import { ContactButton } from "@/components/site/contact-button";
import { PdfPage, SAMPLE_REPORT, Section, WallBand, sampleDate, text } from "../foundation";
import { HERO } from "./copy";
import { HeroCrew, HeroPaper } from "./hero-life";
import styles from "./hero.module.css";

/** Desktop size of the page (PAGE.md 5.1: 400 x 566). Tablet and phone scale it in CSS. */
const PDF_W = 400;

export function Hero() {
  const date = sampleDate();
  return (
    <Section id="top" labelledBy="hero-h" end="band" flushTop className={styles.hero}>
      <div className={styles.grid}>
        <div className={styles.copy}>
          <h1 id="hero-h" className={`${text.h1} ${styles.h1}`}>
            {HERO.h1}
          </h1>
          <p className={`${text.lead} ${styles.sub}`}>{HERO.sub}</p>
          <div className={styles.actions}>
            <span className={styles.cta}>
              <ContactButton />
            </span>
            <a className={styles.sample} href={HERO.sample.href}>
              {HERO.sample.label}
            </a>
          </div>
          <p className={styles.status}>{HERO.status}</p>
        </div>

        <div className={styles.paperCol}>
          <p className={styles.method}>{HERO.method}</p>
          <div className={styles.paperFrame}>
            <HeroPaper href={HERO.sample.href} className={styles.paper}>
              <PdfPage page={1} report={SAMPLE_REPORT} width={PDF_W} date={date} className={styles.pdf} />
            </HeroPaper>
          </div>
        </div>

        <div className={styles.crew}>
          <HeroCrew />
        </div>
      </div>
      <WallBand id="hero" />
    </Section>
  );
}
