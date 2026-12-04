// Art on the page (PAGE.md 2.1 and 6). <Plate> is one image with its credit on a <Stamp>: lab C's stamp plate
// (perforated edge, panel colour, Mono 13 px), so the five pieces of art read as one family. <Sheet> is lab A's
// drawing sheet (1 px ink frame, inner hairline, zone numbers, title block), used by K-01 (the stack) and K-02 (the
// key plan). Art is baked as an ink duotone in the files; no CSS filters.
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { sampleDate, siteShort, type SampleDate } from "../sample-day";
import styles from "./art.module.css";

/** A credit on a perforated stamp plate. */
export function Stamp({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`${styles.stamp} ${className}`}>{children}</p>;
}

export type PlateProps = {
  src: string;
  /** intrinsic size of `src` */
  width: number;
  height: number;
  /** next/image sizes; required, so every image loads the right file */
  sizes: string;
  /** The credit, exactly as in PAGE.md 6. Rendered on a Stamp. Omit to render the credit yourself. */
  credit?: ReactNode;
  /** Crop box ratio (width / height), e.g. 4 for the Breitner band. Default: the image's own. */
  ratio?: number;
  /** Phone crop ratio, e.g. 2.4 for Heliopolis, 4 for Breitner, 3 for Lachaise. Default: `ratio`. */
  phoneRatio?: number;
  /** object-position for the crop, e.g. "50% 0%" for Lachaise's top. */
  focus?: string;
  /** "panel": 24 px radius. "hairline": square corners with a hairline (Lachaise). Default "panel". */
  frame?: "panel" | "hairline" | "none";
  /** The art is decoration next to words that say the same; alt is empty by default. */
  alt?: string;
  /** Lazy unless it is in the first screen (only Heliopolis may be near it; Breitner and Lachaise never are). */
  priority?: boolean;
  className?: string;
};

export function Plate({ src, width, height, sizes, credit, ratio, phoneRatio, focus, frame = "panel", alt = "", priority = false, className = "" }: PlateProps) {
  const r = ratio ?? width / height;
  const style = {
    "--plate-ratio": r,
    "--plate-ratio-phone": phoneRatio ?? r,
    "--plate-focus": focus ?? "50% 50%",
  } as CSSProperties;
  return (
    <figure className={`${styles.plate} ${className}`} style={style}>
      <div className={styles.crop} data-frame={frame}>
        <Image src={src} alt={alt} width={width} height={height} sizes={sizes} quality={75} priority={priority} loading={priority ? undefined : "lazy"} />
      </div>
      {credit && (
        <figcaption>
          <Stamp>{credit}</Stamp>
        </figcaption>
      )}
    </figure>
  );
}

export type SheetProps = {
  children: ReactNode;
  /** "K-01", "K-02" */
  sheet: string;
  /** the drawing's name in the title block */
  drawing: string;
  date?: SampleDate;
  zones?: number;
  id?: string;
  className?: string;
  /** extra title block cells before Project */
  extra?: ReactNode;
};

/** A drawing sheet. The frame, zone numbers and title block are aria-hidden; the children carry the meaning. */
export function Sheet({ children, sheet, drawing, date: dateProp, zones = 8, id, className = "", extra }: SheetProps) {
  const date = dateProp ?? sampleDate();
  return (
    <div className={`${styles.sheet} ${className}`} id={id}>
      <div className={styles.zonesTop} aria-hidden="true">
        {Array.from({ length: zones }, (_, i) => (
          <i key={i}>{i + 1}</i>
        ))}
      </div>
      <div className={styles.zonesSide} aria-hidden="true">
        {["A", "B", "C", "D"].map((z) => (
          <i key={z}>{z}</i>
        ))}
      </div>
      <div className={styles.inner}>{children}</div>
      <div className={styles.titleBlock} aria-hidden="true">
        {extra}
        <div>
          <span>Project</span>
          {siteShort}
        </div>
        <div>
          <span>Drawing</span>
          {drawing}
        </div>
        <div>
          <span>Date</span>
          {date.short} {date.year}
        </div>
        <div>
          <span>Sheet</span>
          {sheet}
        </div>
      </div>
    </div>
  );
}
