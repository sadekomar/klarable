import Image from "next/image";
import type { ReactNode } from "react";

// A plain phone frame around a real app screen (390 x 844 CSS px screens, captured at 2x).
export function Phone({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-[2.6rem] border border-line bg-surface p-[3.2%] shadow-lg ${className}`}>
      <div className="relative aspect-[390/844] overflow-hidden rounded-[2.1rem] border border-line bg-surface">{children}</div>
    </div>
  );
}

export function Screen({ src, alt, priority = false, sizes = "320px" }: { src: string; alt: string; priority?: boolean; sizes?: string }) {
  return <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover object-top" />;
}

export const SCREENS = {
  home: { src: "/screens/field-home.webp", alt: "Klarable Field on a site engineer's phone: today's reports for each site, and this week's numbers. Sample data, in Arabic." },
  newReport: { src: "/screens/field-new.webp", alt: "Starting a new daily report in Klarable Field: project, date, weather and the required sections. In Arabic." },
  list: { src: "/screens/field-list.webp", alt: "The report log in Klarable Field: every daily report by date, with its number, people on site and status. Sample data." },
  manager: { src: "/screens/field-manager-home.webp", alt: "The project manager's view in Klarable Field: which sites have sent today, manpower this week and the latest delays. Sample data." },
  report: { src: "/screens/field-report.webp", alt: "A full daily report in Klarable Field for Tower B, New Cairo: manpower by trade, equipment, works done, delays, safety, tomorrow's plan and signatures. Sample data." },
  summary: { src: "/screens/field-summary.webp", alt: "The period summary in Klarable Field: manpower, working hours, delays and deliveries across all projects, compared with the previous period. Sample data." },
} as const;
