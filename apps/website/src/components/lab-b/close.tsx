import Image from "next/image";
import { Plate } from "./chrome";
import { Contact } from "./contact";

// A 24 px copy of the baked plate, shown blurred while the full image loads (no flat olive block on phones).
const PLATE_BLUR =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAA0JCgsKCA0LCgsODg0PEyAVExISEyccHhcgLikxMC4pLSwzOko+MzZGNywtQFdBRkxOUlNSMj5aYVpQYEpRUk//2wBDAQ4ODhMREyYVFSZPNS01T09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0//wAARCAAPABgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDdGsXapudyqqeeBzQ/iIiUQ8liNwNZbuHhdWG4t0OcYqIQwqEdy29O4FcCt1Ny/JrErsxmYqrAYG6isydYnfdg5+tFPQNT/9k=";

/**
 * The close: Breitner's Lunchtime runs edge to edge, and the founders' letter overlaps its lower edge, so the
 * page ends the way it starts (a painting with the paper standing on it). The letter carries its own button.
 */
export function Close({ dateShort }: { dateShort: string }) {
  return (
    <section className="lb-close" id="book" aria-labelledby="lb-close-h">
      <div className="lb-close-art" style={{ backgroundImage: `url(${PLATE_BLUR})` }}>
        <Image src="/lab/b/a02-breitner-noon.jpg" alt="" fill sizes="100vw" />
        <div className="wrap lb-close-plate">
          <Plate>George Hendrik Breitner, Lunchtime at the Building Site on the Van Diemenstraat, 1897. Rijksmuseum.</Plate>
        </div>
      </div>
      <div className="wrap">
        <article className="pdf lb-letter">
          <h2 id="lb-close-h" className="ptitle">
            See it on your own sites.
          </h2>
          <p className="pmeta">Cairo, {dateShort}</p>
          <blockquote>We will walk you through one sample day and look at how your sites report today.</blockquote>
          <p className="under">
            <b>Omar Sadek</b>, product and engineering · <b>Mohammed Shoukry</b>, customers
          </p>
          <div className="lb-letter-act">
            <Contact topic="Klarable Field" />
            <a className="tl" href="#daily-site-report">
              See a sample daily report
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
