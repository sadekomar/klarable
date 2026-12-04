import Image from "next/image";
import { Contact } from "./contact";
import { AwakeBlock } from "./crew";
import { Pdf, PdfCrop } from "./pdf";
import { Strip } from "./strip";

const ART = {
  painting: {
    d: "/lab/b/a05-holst-pit.jpg",
    m: "/lab/b/a05-holst-sun-m.jpg",
    credit: "Richard Roland Holst, Building Site in Amsterdam, 1891. Rijksmuseum.",
  },
  // ?art=photo: a stand-in until a Cairo wall photo is shot or licensed.
  photo: {
    d: "/lab/b/b09-heliopolis.jpg",
    m: "/lab/b/b09-heliopolis-m.jpg",
    credit: "American Colony Photo Dept., Sharia Masr, Heliopolis, 1934. Library of Congress.",
  },
} as const;

// Hero wall: a full-width strip along the painting's lower edge. Round 3: the painting runs down behind today's
// course, so the course is being built in the pit, not stopping at a white hole. Today's course runs under the PDF
// (which stands left of centre, leaving the barrow man in view) and ends in today's Sky unit, lowered once at first
// paint, with the awake block on the next unit's place, looking up at the report.
const WALL_W = 1136;
const WALL_TODAY = 13;

export function Hero({
  dateLong,
  dateShort,
  label,
  art,
  t1 = "a",
}: {
  dateLong: string;
  dateShort: string;
  label: string;
  art: "painting" | "photo" | "none";
  t1?: "a" | "b";
}) {
  const a = art === "none" ? null : ART[art];
  return (
    <section className="lb-hero" aria-labelledby="lb-h1">
      <div className="wrap">
        <div className="lb-hero-text">
          <h1 id="lb-h1" className="h1">
            Your site engineers send the daily report. You read it by evening.
          </h1>
          <p className="lb-hero-sub">
            Klarable Field is a daily site report app for construction and contracting companies. Your site engineers fill it in on their phones:
            manpower, equipment, work done, delays and photos. You get one PDF per site, with the engineer&apos;s name and send time on it.
          </p>
          <div className="lb-actions">
            <Contact topic="Klarable Field" />
            <a className="tl" href="#daily-site-report">
              See a sample daily report
            </a>
          </div>
          <p className="lb-status">Start with one site. Nobody pays per person.</p>
        </div>

        <div className="lb-stage" data-art={art} data-t1={t1}>
          {a ? (
            <div className="lb-art">
              <Image src={a.d} alt="" fill loading="eager" fetchPriority="high" sizes="(max-width: 760px) 1px, (max-width: 1200px) 100vw, 1136px" />
            </div>
          ) : (
            <div className="lb-art lb-art-none" />
          )}
          <div className="lb-hero-wall">
            <Strip W={WALL_W} h={20} rows={2} today={WALL_TODAY} look={{ x: -0.9, y: -1 }} fluid crew={t1 === "a"} />
          </div>
          {t1 === "b" ? (
            <div className="lb-char-d" aria-hidden="true">
              <AwakeBlock width={190} look={{ x: -1, y: -0.7 }} className="lb-char-live" style={{ position: "relative", height: "auto", width: "100%" }} />
            </div>
          ) : null}
          <div className="lb-obj">
            <Pdf dateLong={dateLong} dateShort={dateShort} label={label} seal="load" className="hero" foot="Sample company and invented data." />
          </div>
        </div>
        {a ? <p className="lb-caption lb-caption-d mono">{a.credit}</p> : null}

        <div className="lb-hero-m" data-t1={t1}>
          {t1 === "b" ? (
            // T1 option B: the block big and alive, standing on today's course in front of the art, then the PDF.
            <div className="lb-char-m" data-art={art}>
              {a ? (
                <div className="lb-art-m">
                  <Image src={a.m} alt="" fill loading="eager" fetchPriority="high" sizes="(max-width: 760px) 100vw, 1px" />
                </div>
              ) : (
                <div className="lb-art-m lb-art-none" />
              )}
              <div className="lb-char-wall" aria-hidden="true">
                <Strip W={358} h={18} rows={2} today={9} crew={false} fluid />
              </div>
              <div className="lb-char-block" aria-hidden="true">
                <AwakeBlock width={150} look={{ x: 0.8, y: 0.9 }} className="lb-char-live" style={{ position: "relative", width: "100%", height: "auto" }} />
              </div>
            </div>
          ) : a ? (
            <div className="lb-art-m">
              <Image src={a.m} alt="" fill loading="eager" fetchPriority="high" sizes="(max-width: 760px) 100vw, 1px" />
            </div>
          ) : null}
          <PdfCrop dateShort={dateShort} label={label} />
          {a ? <p className="lb-caption mono">{a.credit}</p> : null}
        </div>
      </div>
    </section>
  );
}
