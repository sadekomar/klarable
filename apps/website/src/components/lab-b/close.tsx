import Image from "next/image";
import { ContactButton } from "@/components/site/contact-button";
import { Plate } from "./chrome";

export function PlateBand() {
  return (
    <div className="lb-plate-band">
      <div className="wrap">
      <div className="frame">
        <Image src="/lab/b/a02-breitner-lunchtime.jpg" alt="" fill sizes="(max-width: 1200px) 100vw, 1136px" />
        <Plate>George Hendrik Breitner, Lunchtime at the Building Site on the Van Diemenstraat, 1897. Rijksmuseum.</Plate>
      </div>
      </div>
    </div>
  );
}

/** The close as the evening PDF: the page ends on the object it began with, written and signed by the founders. */
export function Close({ dateShort }: { dateShort: string }) {
  return (
    <section className="lb-close" id="book" aria-labelledby="lb-close-h">
      <div className="wrap">
        <article className="pdf lb-letter">
          <div className="phead">
            <div>
              <div className="pco">Klarable</div>
              <h2 id="lb-close-h" className="ptitle">
                See it on your own sites.
              </h2>
            </div>
            <div className="pmeta">{dateShort}</div>
          </div>
          <blockquote>We will walk you through one sample day and look at how your sites report today.</blockquote>
          <div className="signed">
            <div>
              <b>Omar Sadek</b>
              <span>product and engineering</span>
            </div>
            <div>
              <b>Mohammed Shoukry</b>
              <span>customers</span>
            </div>
          </div>
          <div className="pfoot">
            <span>Klarable, Cairo</span>
            <span>Page 1 of 1</span>
          </div>
        </article>
        <div className="lb-cta-row">
          <ContactButton topic="Klarable Field" />
          <div className="lb-close-links">
            <a className="tl" href="#daily-site-report">
              See a sample daily report
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
