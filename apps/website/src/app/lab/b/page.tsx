import type { Metadata } from "next";
import { LabFooter, LabHeader } from "@/components/lab-b/chrome";
import { Close } from "@/components/lab-b/close";
import { Contact } from "@/components/lab-b/contact";
import { DragTheDay } from "@/components/lab-b/day";
import { Hero } from "@/components/lab-b/hero";
import { RecordWall } from "@/components/lab-b/record";
import { fmtLong, fmtShort, pdfLabel, sampleDate, wallCourses } from "@/components/lab-b/sample-day";
import { Pricing, Questions, YourData } from "@/components/lab-b/plain";
import { TryIt } from "@/components/lab-b/try-it";
import { Who } from "@/components/lab-b/who";
import { hasDrawn, hasHand, readTaste } from "@/components/lab-b/taste";
import { caveat, plexSerif, zillaSlab } from "@/components/lab-b/taste-fonts";
import "@/components/lab-b/lab.css";
import "@/components/lab-b/taste.css";

export const metadata: Metadata = {
  title: "Lab B, Sunlit site",
  robots: { index: false, follow: false },
};

export const revalidate = 3600;

export default async function LabB({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  // Taste calls as query params (?t1=b&t5=large&t7=c&t8=both&t10=off&art=photo); see docs/landing/design/prototypes/b/README.md.
  const taste = readTaste(sp);
  const { art } = taste;
  const fonts = [taste.t7 === "b" ? plexSerif.variable : "", taste.t7 === "c" ? zillaSlab.variable : "", hasHand(taste) ? caveat.variable : ""]
    .filter(Boolean)
    .join(" ");
  const day = sampleDate();
  const dateLong = fmtLong(day);
  const dateShort = fmtShort(day);
  const label = pdfLabel(day);
  const courses = wallCourses(day).map((c) => ({ month: c.month, days: c.days.map((d) => fmtShort(d).split(" ").slice(0, 2).join(" ")) }));

  return (
    <div className={`lb ${fonts}`} data-lab="b" data-t7={taste.t7} data-t10={taste.t10}>
      <LabHeader />
      <Hero dateLong={dateLong} dateShort={dateShort} label={label} art={art} t1={taste.t1} />

      <Who drawn={hasDrawn(taste)} />

      <section className="sec" id="daily-site-report" aria-labelledby="lb-try">
        <div className="wrap">
          <h2 id="lb-try" className="h2">
            What goes into a daily site report.
          </h2>
          <p className="lead">
            A daily site report records one site&apos;s day: the weather, who worked, with what, what got done, any delays, and tomorrow&apos;s plan.
            Some teams call it a daily progress report (DPR), a site diary or a daily construction report.
          </p>
          <p className="lb-instr">Try it: change this sample report, then press Send.</p>
          <TryIt dateLong={dateLong} dateShort={dateShort} label={label} moment={taste.t5} />
          <div className="lb-cta-row">
            <Contact topic="Klarable Field" />
            <p className="small">We will show you this with one of your own sites.</p>
          </div>
        </div>
      </section>

      <section className="sec" id="how-it-works" aria-labelledby="lb-how">
        <div className="wrap">
          <h2 id="lb-how" className="h2">
            How a day on site becomes one report by evening.
          </h2>
          <p className="lead">With Klarable Field, your site engineer writes things down as they happen and sends one report before the shift ends.</p>
          <DragTheDay dateShort={dateShort} hand={hasHand(taste)} />
        </div>
      </section>

      <section className="lb-record" id="record" aria-labelledby="lb-rec">
        <div className="wrap">
          <h2 id="lb-rec" className="h2">
            Every daily site report, kept by site and date.
          </h2>
          <p className="lead">
            When the consultant asks what happened on site on a day in March, you open that day&apos;s report: who was there, what ran, what stopped, and
            the photos, as written that evening.
          </p>
          <p className="body" style={{ marginTop: 16 }}>
            Each report keeps the time it was sent.
          </p>
          <RecordWall courses={courses} latest={`Latest report, ${dateShort}, sent 17:42`} dateShort={dateShort} />
        </div>
      </section>

      <Pricing />
      <YourData />
      <Questions />

      <Close dateShort={dateShort} hand={hasHand(taste)} />
      <LabFooter />
    </div>
  );
}
