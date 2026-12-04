// "What goes into a daily site report." (PAGE.md 5.3): the definition, the field list as a bento, then Try it, the
// day's course standing on band 3, then the CTA row. A server component; Try it is the one client island, and the
// bento's fragments read the shared report so they follow what the visitor changes.
import { ContactButton } from "@/components/site/contact-button";
import { Section, sampleDate, text } from "../foundation";
import { COPY } from "./copy";
import { Fields } from "./fields";
import { ShareLink } from "./share";
import { TryIt } from "./try-it";
import styles from "./report.module.css";

export function DailySiteReport() {
  const date = sampleDate();
  return (
    <Section id="daily-site-report" labelledBy="report-h" className={styles.section}>
      <div className={styles.intro}>
        <h2 id="report-h" className={text.h2}>
          {COPY.h2}
        </h2>
        <p className={text.lead}>{COPY.lead}</p>
        <p className={`${text.body} ${styles.quiet}`}>{COPY.second}</p>
        <p className={text.body}>{COPY.product}</p>
      </div>

      <Fields />
      <p className={`${text.body} ${styles.format}`}>{COPY.format}</p>

      <p className={styles.instruction}>{COPY.instruction}</p>
      <TryIt dateShort={date.short} />

      <div className={styles.cta}>
        <ContactButton topic="Klarable Field" />
        <p className={styles.ctaUnder}>{COPY.cta.under}</p>
        <ShareLink />
      </div>
    </Section>
  );
}
