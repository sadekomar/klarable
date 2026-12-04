// Site photos in the sample are drawn, not shot: small line drawings in the sheet's pen, one per subject the sample
// day names. Ported from lab A's parts.tsx. Never an empty slot.
import { photos } from "../sample-day";
import styles from "./pdf.module.css";

const SKETCHES = [
  // Blockwork, level 7
  "M5 25H35M6 9H34V25H6ZM6 13H34M6 17H34M6 21H34M13 9V13M23 9V13M18 13V17M28 13V17M11 17V21M21 17V21M31 17V21M16 21V25M26 21V25",
  // Rebar mesh on the level 8 deck
  "M3 24H37M6 7L4 23M13 7L12 23M20 7V23M27 7L28 23M34 7L36 23M5 10H35M4.6 14H35.4M4.3 18H35.7M4 22H36",
  // Level 3 riser and the pressure gauge
  "M12 3V27M16 3V27M10 8H18M10 22H18M16 13H22M26 13m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M26 13L28.2 10.6M24 24H32",
  // Slab formwork and props, level 8
  "M3 26H37M4 7H36M4 9.5H36M8 9.5V26M16 9.5V26M24 9.5V26M32 9.5V26M8 17L16 12M16 17L24 12M24 17L32 12",
  // Tower crane
  "M13 27V7M17 27V7M13 11L17 15M17 15L13 19M13 19L17 23M5 7H37M15 2L5 7M15 2L37 7M31 7V17M29.5 17H32.5M9 27H21",
  // Concrete pump, booked for the pour
  "M2 27.5H38M4 20H27V24H4ZM27 24V15H32L36 19.5V24ZM29 16.5H31.5L34 19.5H29ZM9 24a1.8 1.8 0 1 0 0.01 0M20 24a1.8 1.8 0 1 0 0.01 0M31 24a1.8 1.8 0 1 0 0.01 0M8 20V17H13V20M10.5 17L6 6L24 3.5L29 8M29 8V12.5",
] as const;

export const sketchName = (n: number) => photos.names[n % photos.names.length]!;

export function Sketch({ n, className = "" }: { n: number; className?: string }) {
  return (
    <svg className={`${styles.sketch} ${className}`} viewBox="0 0 40 30" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <path d={SKETCHES[n % SKETCHES.length]} />
    </svg>
  );
}
