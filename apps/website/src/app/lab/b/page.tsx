import type { Metadata } from "next";
import { ContactButton } from "@/components/site/contact-button";
import { LabFooter, LabHeader } from "@/components/lab-b/chrome";
import { Close, PlateBand } from "@/components/lab-b/close";
import { DragTheDay } from "@/components/lab-b/day";
import { Hero } from "@/components/lab-b/hero";
import { RecordWall } from "@/components/lab-b/record";
import { fmtLong, fmtShort, pdfLabel, sampleDate, wallCourses } from "@/components/lab-b/sample-day";
import { Pricing, Questions, YourData } from "@/components/lab-b/plain";
import { TryIt } from "@/components/lab-b/try-it";
import { Who } from "@/components/lab-b/who";
import "@/components/lab-b/lab.css";

export const metadata: Metadata = {
  title: "Lab B, Sunlit site",
  robots: { index: false, follow: false },
};

export const revalidate = 3600;

export default async function LabB({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const art = sp.art === "none" ? "none" : "painting";
  const day = sampleDate();
  const dateLong = fmtLong(day);
  const dateShort = fmtShort(day);
  const label = pdfLabel(day);
  const courses = wallCourses(day).map((c) => ({ month: c.month, days: c.days.map((d) => fmtShort(d).split(" ").slice(0, 2).join(" ")) }));

  return (
    <div className="lb" data-lab="b">
      <LabHeader />
      <Hero dateLong={dateLong} dateShort={dateShort} label={label} art={art} />

      <Who />

      <section className="sec" id="daily-site-report" aria-labelledby="lb-try" style={{ paddingTop: 48 }}>
        <div className="wrap">
          <h2 id="lb-try" className="h2">
            What goes into a daily site report.
          </h2>
          <p className="lead">
            A daily site report records one site&apos;s day: the weather, who worked, with what, what got done, any delays, and tomorrow&apos;s plan.
            Some teams call it a daily progress report (DPR), a site diary or a daily construction report.
          </p>
          <p className="lb-instr">Try it: change this sample report, then press Send.</p>
          <TryIt dateLong={dateLong} dateShort={dateShort} label={label} />
          <div className="lb-cta-row">
            <ContactButton topic="Klarable Field" />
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
          <DragTheDay dateShort={dateShort} />
          <div className="lb-route" aria-label="Who reads the report" role="group">
            <div className="track" aria-hidden="true">
              <span className="seg s1" />
              <span className="seg s2" />
              <span className="run">
                <span className="sheet" />
              </span>
            </div>
            <ol>
              <li>
                <span className="dot" aria-hidden="true" />
                <b>Site engineer sends it</b>
                <span>17:42, from site</span>
              </li>
              <li>
                <span className="dot" aria-hidden="true" />
                <b>You read it by evening</b>
                <span>One PDF per site</span>
              </li>
              <li>
                <span className="dot" aria-hidden="true" />
                <b>Technical office, at month end</b>
                <span>Kept by site and date</span>
              </li>
            </ol>
          </div>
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
        </div>
        <RecordWall courses={courses} latest={`Latest report, ${dateShort}, sent 17:42`} dateShort={dateShort} />
      </section>

      <Pricing />
      <YourData />
      <Questions />

      <PlateBand />
      <Close dateShort={dateShort} />
      <LabFooter />
    </div>
  );
}
