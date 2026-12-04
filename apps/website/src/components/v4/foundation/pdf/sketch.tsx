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
  // Tower crane stopped by wind, 11:00
  "M14 27V9M18 27V9M14 13L18 17M18 17L14 21M14 21L18 25M5 9H33M16 4L5 9M16 4L33 9M10 27H22M24 14C27 12 30 12 33 14.5M26 18C29 16 32 16 35 18.5M24 22C27 20 30 20 33 22.5",
  // The gauge on the level 3 riser
  "M20 15m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M20 15L14.6 18.6M12.8 10.2L14.3 11.3M20 7.2V9M27.2 10.2L25.7 11.3M20 24V27.5M15 27.5H25",
  // Rebar bundles, level 8 deck
  "M4 26H36M10 22.7a1.9 1.9 0 1 0 0.01 0M15 22.7a1.9 1.9 0 1 0 0.01 0M20 22.7a1.9 1.9 0 1 0 0.01 0M25 22.7a1.9 1.9 0 1 0 0.01 0M30 22.7a1.9 1.9 0 1 0 0.01 0M12.5 18.9a1.9 1.9 0 1 0 0.01 0M17.5 18.9a1.9 1.9 0 1 0 0.01 0M22.5 18.9a1.9 1.9 0 1 0 0.01 0M27.5 18.9a1.9 1.9 0 1 0 0.01 0M15 15.1a1.9 1.9 0 1 0 0.01 0M20 15.1a1.9 1.9 0 1 0 0.01 0M25 15.1a1.9 1.9 0 1 0 0.01 0M20 11.3V6",
  // Props under the level 8 slab
  "M3 6H37M3 8.5H37M3 27H37M9 8.5V25M17 8.5V25M25 8.5V25M33 8.5V25M7.5 13H10.5M15.5 13H18.5M23.5 13H26.5M31.5 13H34.5M7 27V25H11V27M15 27V25H19V27M23 27V25H27V27M31 27V25H35V27",
  // Door opening in the level 7 blockwork
  "M4 26H36M5 6H35V26H5ZM16 26V14H24V26M15 12H25V14H15ZM5 10H35M5 14H15M25 14H35M5 18H16M24 18H35M5 22H16M24 22H35M12 6V10M22 6V10M30 6V10M9 10V14M19 10V12M29 10V14M12 14V18M30 14V18M9 18V22M31 18V22",
] as const;

export const sketchName = (n: number) => photos.names[n % photos.names.length]!;

export function Sketch({ n, className = "" }: { n: number; className?: string }) {
  return (
    <svg className={`${styles.sketch} ${className}`} viewBox="0 0 40 30" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <path d={SKETCHES[n % SKETCHES.length]} />
    </svg>
  );
}
