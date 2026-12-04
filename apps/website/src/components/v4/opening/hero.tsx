// The hero `#top` (PAGE.md 5.1, COPY.md 1.4, frames/hero.png). Headline left, the evening PDF's page 1 right and
// the largest object on the screen, standing on band 1; the crew small on the band, each on the bond, eyes on the
// PDF: Planner, Counter and Chaser under the copy, the Closer at the PDF's left foot, so the composition runs
// headline, crew, paper. Phone: the method note on one line, then the PDF's top as a crop, set into the band and
// bleeding off the right edge; the Closer on the band at the gutter, peeking from behind the paper's corner.
//
// Server HTML holds everything a reader needs; the client islands only add life: the crew's gaze target and, while
// the pointer reads a row of the PDF, the nearest member looking at that row (crewBus "look").
import { ContactButton } from "@/components/site/contact-button";
import { PdfPage, SAMPLE_REPORT, Section, WallBand, sampleDate, text } from "../foundation";
import { HERO } from "./copy";
import { HeroCrew, HeroPaper } from "./hero-life";
import { RiskLine } from "./risk-strip";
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
            <RiskLine className={styles.status} />
          </div>
        </div>

        <div className={styles.paperCol}>
          <p className={styles.method}>{HERO.method}</p>
          <div className={styles.paperFrame}>
            <HeroPaper href={HERO.sample.href} className={styles.paper}>
              <PdfPage page={1} report={SAMPLE_REPORT} width={PDF_W} date={date} className={styles.pdf} />
            </HeroPaper>
          </div>
        </div>

        <HeroCrew className={styles.crew} />
      </div>
      <WallBand id="hero" />
    </Section>
  );
}
