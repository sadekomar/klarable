import Image from "next/image";
import { ContactButton } from "@/components/site/contact-button";
import { Plate } from "./chrome";

// A 24 px copy of the baked plate, shown blurred while the full image loads (no flat olive block on phones).
const PLATE_BLUR =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAA0JCgsKCA0LCgsODg0PEyAVExISEyccHhcgLikxMC4pLSwzOko+MzZGNywtQFdBRkxOUlNSMj5aYVpQYEpRUk//2wBDAQ4ODhMREyYVFSZPNS01T09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0//wAARCAAPABgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDXGp3KrlmIC9eBzQ2tkSeXySRkGs9mDxMGGSffpTBFEoRmJ3p3ArAstvqUjMTKSoOMDNFUJVjZt3OfrRT0A//Z";

export function PlateBand() {
  return (
    <div className="lb-plate-band">
      <div className="wrap">
        <div className="frame" style={{ backgroundImage: `url(${PLATE_BLUR})` }}>
          <Image src="/lab/b/a02-breitner-day.jpg" alt="" fill sizes="(max-width: 1200px) 100vw, 1136px" />
          <Plate>George Hendrik Breitner, Lunchtime at the Building Site on the Van Diemenstraat, 1897. Rijksmuseum.</Plate>
        </div>
      </div>
    </div>
  );
}

/** The close as an evening letter: the page ends on paper, written and signed by the founders. */
export function Close({ dateShort }: { dateShort: string }) {
  return (
    <section className="lb-close" id="book" aria-labelledby="lb-close-h">
      <div className="wrap">
        <article className="pdf lb-letter">
          <h2 id="lb-close-h" className="ptitle">
            See it on your own sites.
          </h2>
          <p className="pmeta">Cairo, {dateShort}</p>
          <blockquote>We will walk you through one sample day and look at how your sites report today.</blockquote>
          {/* The founders' real signatures go on the two rules below once they are scanned. Nothing is drawn in their place. */}
          <div className="signed">
            <div>
              <span className="sig" aria-hidden="true" />
              <b>Omar Sadek</b>
            </div>
            <div>
              <span className="sig" aria-hidden="true" />
              <b>Mohammed Shoukry</b>
            </div>
          </div>
          <p className="under">Omar Sadek, product and engineering · Mohammed Shoukry, customers</p>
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
