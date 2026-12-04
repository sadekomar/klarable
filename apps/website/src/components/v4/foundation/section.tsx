// <Section id>: the shell every section renders inside (PAGE.md 2.1 and 10.3). Full width; its content box is the
// 1200 px container with the side gutter, centred, so a <WallBand> placed directly inside it breaks out to the
// viewport's edges. A section that ends on its band passes end="band" (no bottom padding: the band is the divider).
import type { ReactNode } from "react";
import styles from "./section.module.css";

export type SectionProps = {
  /** the anchor, stable: top, who-its-for, daily-site-report, how-it-works, owner, record, pricing, your-data,
   *  questions, book */
  id: string;
  children: ReactNode;
  /** id of the section's heading, for aria-labelledby */
  labelledBy?: string;
  /** "dark": the one ink section (pricing) */
  tone?: "light" | "dark";
  /** "band": the section ends on its wall band; "pad": normal bottom padding */
  end?: "pad" | "band";
  /** drop the top padding (the hero, which sits under the header) */
  flushTop?: boolean;
  className?: string;
};

export function Section({ id, children, labelledBy, tone = "light", end = "pad", flushTop = false, className = "" }: SectionProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${styles.section} ${className}`} data-tone={tone} data-end={end} data-flush-top={flushTop || undefined}>
      <div className={styles.content}>{children}</div>
    </section>
  );
}
