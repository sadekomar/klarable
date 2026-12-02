import Image from "next/image";
import offsets from "@/lib/field-report-offsets.json";
import { SCREENS } from "./phone";

const H = offsets.__height; // CSS px height of the captured report page (390 px wide)
const SCREEN_H = 844;
const LEAD = 96; // how far below the top of the screen the part's heading lands

/** Where the part's heading sits, as a share of the screen's height, once scrolled to. */
export const HEADING_AT = (LEAD / SCREEN_H) * 100;

/** The real daily report inside a phone screen, scrolled so `part` (an Arabic section heading, or "header")
 *  sits near the top. Fills a Phone's screen. */
export function ReportScreen({ part, sizes = "340px" }: { part: string; sizes?: string }) {
  const at = part === "header" ? 0 : ((offsets as Record<string, number>)[part] ?? 0) - LEAD;
  const top = Math.max(0, Math.min(at, H - SCREEN_H));
  return (
    <div
      className="absolute inset-x-0 top-0 transition-transform duration-(--duration-move) ease-move motion-reduce:transition-none"
      style={{ aspectRatio: `390 / ${H}`, transform: `translateY(-${(top / H) * 100}%)` }}
    >
      <Image src={SCREENS.report.src} alt={SCREENS.report.alt} fill sizes={sizes} className="object-cover object-top" />
    </div>
  );
}
