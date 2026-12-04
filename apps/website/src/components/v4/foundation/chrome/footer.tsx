// The v4 footer (PAGE.md 5, COPY.md 14.1): the wordmark on one course of the wall, the company line, the approved
// "Built one day at a time.", the link columns, the sample note and the credits link. No crew.
import Link from "next/link";
import { Wordmark } from "@/components/brand/Logo";
import { WallBand } from "../wall/band";
import { FOOTER, HOME } from "./copy";
import styles from "./chrome.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footIn}>
        <Link href={HOME} aria-label="Klarable home" className={styles.footMark}>
          <Wordmark ascender={26} aria-hidden="true" />
        </Link>
        <WallBand id="footer" />
        <div className={styles.footGrid}>
          <div className={styles.footAbout}>
            <p>{FOOTER.company}</p>
            <p className={styles.footLine}>{FOOTER.line}</p>
          </div>
          {FOOTER.columns.map((c) => (
            <nav key={c.title} aria-label={c.title} className={styles.footCol}>
              <p>{c.title}</p>
              <ul>
                {c.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className={styles.footBottom}>
          <p data-nosnippet="">{FOOTER.sampleNote}</p>
          <Link href={FOOTER.credits.href}>{FOOTER.credits.label}</Link>
        </div>
      </div>
    </footer>
  );
}
