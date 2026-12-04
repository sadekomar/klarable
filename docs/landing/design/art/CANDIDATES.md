# Art candidates

28 real artworks and photographs, each public domain or CC0. Files are in
`apps/website/public/art/candidates/`. The contact sheet is
`docs/landing/design/art/contact-sheet.png`.

Written 4 Dec 2026. Built from `research/art/a1-public-domain.md`, the art
options in `BRIEF.md` section 10, and three new finds from the Met API (c04,
c05, plus a re-check of c06).

## How the licences were checked

- **I read every licence from the holder's own live record today**, by API,
  not from an aggregator or from the research note:
  - The Met: `isPublicDomain: true` on the object record (Open Access, CC0).
  - Art Institute of Chicago: `is_public_domain: true` (AIC releases these
    under CC0).
  - Cleveland Museum of Art: `share_license_status: "CC0"`.
  - Rijksmuseum: the Linked Art object record carries the Public Domain
    Mark 1.0. The image URL was read from the same record, so the file is
    the right object.
  - Library of Congress: rights advisory "No known restrictions on
    publication". This is LoC's judgement, not a guarantee; LoC asks for a
    credit line.
- **Nothing here is CC BY-SA, CC BY or "rights unknown".** No Wikimedia
  Commons uploads.
- **Brand rules applied** (`BRIEF.md` rules 35 and 36, section 10 "Never"):
  no Vermeer, Hiroshige or Monet mood paintings; no Orientalist views, ruins,
  temples, religious, state or army sites; no workers at height without
  protection (Hine is out). There is at most one Egyptian antiquity per
  direction, and each shows work.
- **Before launch:** save each record page as a PDF on the day of use, and
  credit every work in a mono caption and on a `/credits` page.

## File sizes

All are JPEG, longest side 2000 px or less, between 47 KB and 918 KB.
Four files are smaller than 1600 px because that is the largest size the
holder serves openly:

- a08 is 843 px (AIC caps anonymous IIIF requests at 843 px for this image;
  the full file is on the AIC page).
- c05 and c06 are 800 px (the Met's only image).
- c07 is 955 x 2000 (a tall etching, so it is full height).

## Dropped after the contact sheet

- Guerin, *Plan of Chicago, Plate 49*: the open file is a faded strip, not
  the dusk view the research described.
- Middle Kingdom trowel and the plumb bob with Hatshepsut's name: too small
  as objects, and a royal name pulls toward Pharaonic kitsch.
- Mahmoud Said, *Village*, 1923, for an "Egyptian modernist painting"
  direction: the only file is a Commons upload claiming PD-Egypt, with no
  holding museum. It fails the "verify on the source page" bar. No Egyptian
  modernist painting is in an open-access collection I could find.

---

## Direction A. The painted site

Oil and watercolour of real building sites, 1888 to 1920. Mud, timber, sky,
people at work and at rest. This is the Dia move: oil paintings as the
brand's culture layer, warm and unmistakably crafted. Kept in colour; the
earth and sky tones sit close to Sky #7AB3E0 and Sun #F3B23E. Best used
large and calm, one per screen, at the open and the close, never in the
hero's message zone.

| File | Title | Artist | Year | Source | Licence | Section and mood |
| --- | --- | --- | --- | --- | --- | --- |
| a01-breitner-building-site-amsterdam-c1900.jpg | Building Site in Amsterdam | George Hendrik Breitner | c. 1900 | https://www.rijksmuseum.nl/en/collection/SK-A-2977 | Public Domain (Rijksmuseum, PD Mark 1.0) | Section 2, the problem, or the band under the hero. A real site in daylight: horse, cart, timber. The strongest single painting of a site; wide format suits a full-bleed band. |
| a02-breitner-lunchtime-building-site-1897.jpg | Lunchtime at the Building Site on the Van Diemenstraat | George Hendrik Breitner | 1897 | https://www.rijksmuseum.nl/en/collection/SK-A-3581 | Public Domain (Rijksmuseum, PD Mark 1.0) | Section 11, close and footer. The crew stops at day's end, which is the moment the report is sent. Pairs with b05, Breitner's own photo of the same scene. |
| a03-breitner-building-site-de-clercqstraat.jpg | Building Site on the De Clercqstraat | George Hendrik Breitner | c. 1890 to 1923 | https://www.rijksmuseum.nl/en/collection/SK-A-3550 | Public Domain (Rijksmuseum, PD Mark 1.0) | Behind the final CTA or the FAQ head. Pale, loose, mostly sky and ground; it can sit behind text without fighting it. |
| a04-breitner-construction-site-amsterdam-c1902.jpg | Construction Site in Amsterdam | George Hendrik Breitner | c. 1902 | https://clevelandart.org/art/1985.145 | CC0 (Cleveland Museum of Art) | Section 7, built one day at a time. Snow on a dug site with a line of workers: a site that keeps going through the season. Same painter as a01 from a second holder. |
| a05-roland-holst-building-site-amsterdam-1891.jpg | Building Site in Amsterdam (Bouwput te Amsterdam) | Richard Roland Holst | 1891 | https://www.rijksmuseum.nl/en/collection/SK-A-4740 | Public Domain (Rijksmuseum, PD Mark 1.0) | Section 3, one day, one report. A whole pit seen from above with each worker at a task: the overview a site engineer writes up. Bright, sandy, legible at small sizes. |
| a06-weir-building-of-the-dam-1908.jpg | The Building of the Dam | Julian Alden Weir | 1908 | https://clevelandart.org/art/1927.171 | CC0 (Cleveland Museum of Art) | Section 8, how it starts. Soft impressionist light on a works site in the trees. Reads premium and calm, not gritty. Private dam on Weir's farm, not a state work. |
| a07-trouillebert-elevated-railway-1888.jpg | Construction of an Elevated Railway: Bridge over the Cours de Vincennes | Paul Désiré Trouillebert | 1888 | https://clevelandart.org/art/1980.289 | CC0 (Cleveland Museum of Art) | Section 9, who is behind it, or a secondary band. Steel being placed over a quiet street at dusk. Secondary pick. |
| a08-sargent-workmen-at-carrara-1911.jpg | Workmen at Carrara | John Singer Sargent | 1911 | https://www.artic.edu/artworks/14796 | CC0 (Art Institute of Chicago) | Crew or "five readers" moment. Three quarrymen carrying rope, bright and human, the most playful of the set. Small file (843 px), so use at card size only. |
| a10-sheeler-church-street-el-1920.jpg | Church Street El | Charles Sheeler | 1920 | https://clevelandart.org/art/1977.43 | CC0 (Cleveland Museum of Art) | Section 6, owner's evening, or the dashboard intro. Flat planes seen from above: the "engineered precision" lean in taste.md. The bridge from painting to product UI. |

## Direction B. Progress photographs

Building sites photographed while being built, 1844 to 1959. Many carry a
date in their own title ("first week of April 1844", "made April 4th, 1912",
"nearly finished", "progress of"). That is exactly what a daily report is.
Use in one ink duotone (#1D2B45 to white) so the different paper tones read
as one set, with a still grain baked in. Best for the "people have always
recorded the day" strip (Option B) and for the record section.

| File | Title | Artist | Year | Source | Licence | Section and mood |
| --- | --- | --- | --- | --- | --- | --- |
| b01-talbot-nelsons-column-construction-1844.jpg | Nelson's Column under Construction, Trafalgar Square | William Henry Fox Talbot | 1844 (first week of April) | https://www.metmuseum.org/art/collection/search/289387 | CC0 (Met Open Access) | Section 7 or the history strip. One of the first photographs of a building site ever, with a date in the title. Warm salt print. |
| b02-talbot-scott-monument-nearly-finished-1844.jpg | Scott Monument Under Construction ("as it appeared when nearly finished") | William Henry Fox Talbot | 1844 | https://clevelandart.org/art/1987.23 | CC0 (Cleveland Museum of Art) | History strip, a tall card. "Nearly finished" is a progress-report caption. Tall format fits a phone column. Civic memorial, not religious. |
| b03-delamotte-progress-crystal-palace-1854.jpg | Progress of the Crystal Palace at Sydenham | Philip Henry Delamotte | 1854 | https://www.metmuseum.org/art/collection/search/269618 | CC0 (Met Open Access) | Section 3 or 7. "Progress of" is the whole idea of a site report. Glass and iron frame, a nod to facade buyers. |
| b04-woolworth-ironwork-april-4-1912.jpg | Woolworth bldg. ironwork, made April 4th, 1912 | Unknown | 1912 | https://www.loc.gov/item/90715771/ | No known restrictions (Library of Congress) | History strip plate 3 (BRIEF Option B). A dated progress photo of a tower's steel. Downloaded from the LoC TIFF master. |
| b05-breitner-photo-lunch-in-the-pit-1897.jpg | Lunch break in the foundation pit on the Van Diemenstraat (Schafttijd in de bouwput) | George Hendrik Breitner | 1897 | https://www.rijksmuseum.nl/en/collection/RP-F-00-630 | Public Domain (Rijksmuseum, PD Mark 1.0) | Pairs with a02. Breitner photographed the scene, then painted it: the record and the finished report, side by side. A ready-made "rough entry becomes a clean page" story. |
| b06-two-bricklayers-tintype-1870s.jpg | Two Bricklayers Holding Bricks and Trowels | Unknown | 1870s to 80s | https://www.metmuseum.org/art/collection/search/291929 | CC0 (Met Open Access) | Section 3, the engineer's beat, or next to the crew. Two tradesmen proud of their tools. Brick in hand rhymes with the wall. |
| b07-howlett-brunel-launching-chains-1857.jpg | Isambard Kingdom Brunel Standing Before the Launching Chains of the Great Eastern | Robert Howlett | 1857 (printed 1863 to 64) | https://www.metmuseum.org/art/collection/search/283083 | CC0 (Met Open Access) | Section 9 or the owner persona. The engineer-owner on his own site. Famous image, so only as a small card; a person as the hero is otherwise banned. |
| b08-rizzuto-cranes-tall-building-1959.jpg | View of construction cranes next to a tall building | Angelo Rizzuto | 1959 | https://www.loc.gov/item/2020636691/ | No known restrictions (Library of Congress) | Bridge to today: tower cranes closest to a modern Gulf site. Graphic verticals work as a narrow band. No people at height. |
| b09-heliopolis-sharia-masr-1934.jpg | Egypt. Heliopolis. Sharia Masr, close to Heliopolis Palace Hotel | American Colony Photo Dept. (Matson Collection) | 1934 to 39 | https://www.loc.gov/item/2019713267/ | No known restrictions (Library of Congress) | Section 9, "built for Egypt", or near the map of Egypt idea. A planned, privately built modern Cairo district: Egypt as a builder of cities, not of ruins. The only modern-Egypt photo with a clean licence. |
| b10-workers-at-pile-driver-brussels-1912.jpg | Workers at a pile driver (Arbeiders bij een heistelling) | Unknown photographer | 1912 | https://www.rijksmuseum.nl/en/collection/RP-F-2002-84 | Public Domain (Rijksmuseum, PD Mark 1.0) | Equipment line in section 3 or 5. Crew and machine together. Dark; needs the duotone to lift it. Secondary. |
| b11-lafon-construction-site-1880s.jpg | Construction Site | Louis Lafon | 1880s | https://www.metmuseum.org/art/collection/search/289043 | CC0 (Met Open Access) | Section 7 or the close. An iron frame with workers along the top beam, clean structural lines. The best match to the curtain-wall signature idea in the set. Workers stand on a floor beam, not a ledge, but keep it far from any safety copy. |

## Direction C. Records, plates and stamps

How people have written down work and pressed their mark on it: an 1846
timesheet, a scribes' granary model, a brick stamped with a seal, a stamped
receipt on clay, a list of builders, and fine line drawings of scaffolds.
This is the most on-message direction: it explains the product (a dated,
signed record) and gives the PDF seal a real ancestor. Line drawings sit on
the white ground in ink; objects are cut out on white. At most one Egyptian
antiquity on the page.

| File | Title | Artist | Year | Source | Licence | Section and mood |
| --- | --- | --- | --- | --- | --- | --- |
| c01-lachaise-account-book-of-hours-1846.jpg | Interior Decorator's Account Book of Hours Spent | Jules-Edmond-Charles Lachaise | 1846 | https://www.metmuseum.org/art/collection/search/432618 | CC0 (Met Open Access) | Section 2, the problem, as the "before". A hand-written log of hours by job, 180 years old. BRIEF's fallback single plate. Sits next to the PDF receipt. |
| c02-meketre-granary-with-scribes.jpg | Model of a Granary with Scribes | Unknown (tomb of Meketre) | c. 1981 to 1975 BCE | https://www.metmuseum.org/art/collection/search/545281 | CC0 (Met Open Access) | History strip plate 1. Men carry sacks while scribes write the count: a daily report in wood. Show to two or three owners first (kitsch risk). |
| c03-rekhmire-brickmakers-facsimile.jpg | Brickmakers, Tomb of Rekhmire (facsimile) | Nina de Garis Davies | facsimile before 1930 (Rogers Fund, 1930); original c. 1479 to 1425 BCE | https://www.metmuseum.org/art/collection/search/544649 | CC0 (Met Open Access) | Alternative to c02 as the one antiquity. Workers mould and stack bricks; flat colour rhymes with the flat wall and crew. Real bricks under cartoon bricks. |
| c04-brick-stamped-with-circular-seal.jpg | Brick Stamped with a Circular Seal | Unknown (Egypt, New Kingdom) | c. 1550 to 1300 BCE | https://www.metmuseum.org/art/collection/search/559385 | CC0 (Met Open Access) | Section 5, the evening PDF, beside the seal. A mud brick pressed with a stamp: our wall unit and our report seal in one object. New find, not in the research. If used, it is the page's one antiquity. |
| c05-cuneiform-receipt-with-stamp-seal.jpg | Cuneiform tablet impressed with stamp seal: receipt, Esagilaya archive | Unknown (Babylonia) | c. 626 to 539 BCE | https://www.metmuseum.org/art/collection/search/322000 | CC0 (Met Open Access) | Small inline image near the PDF receipt Omar likes. A stamped receipt, 2,600 years old. 800 px, so card size only. |
| c06-cuneiform-list-of-builders.jpg | Cuneiform tablet: list of builders | Unknown (Mesopotamia) | c. 1758 BCE | https://www.metmuseum.org/art/collection/search/322452 | CC0 (Met Open Access) | Manpower field, inline. A list of builders, nearly 4,000 years old. Regional, not Egyptian, so it avoids Pharaonic imagery. 800 px. |
| c07-whistler-savoy-scaffolding-1887.jpg | Savoy Scaffolding | James McNeill Whistler | 1887 | https://www.artic.edu/artworks/29620 | CC0 (Art Institute of Chicago) | Section 9, founders, as the engraved plate, or a tall side rail in section 3. Delicate scaffold lines on white paper; the closest real work to a one-line drawing. |
| c08-breitner-two-workers-wheelbarrow-drawing.jpg | Building site with two workers at a wheelbarrow | George Hendrik Breitner | c. 1898 to 1914 | https://www.rijksmuseum.nl/en/collection/RP-T-1949-176-2 | Public Domain (Rijksmuseum, PD Mark 1.0) | Behind FAQ or the template download. A loose sketch; the wheelbarrow is the "works" icon in FINAL.md. Quiet texture under text. Links C back to A. |

---

## How I would use them

- **Pick one direction as the page's art and borrow at most one piece from
  another.** A collage of all three would read as a mood board.
- **My lean: C for the story, A for the open and close.** C explains the
  product (a dated, stamped record) and fits the PDF receipt and the seal.
  One Breitner from A (a02 or a01) gives the Dia-style culture moment at the
  close, where BRIEF allows one painting, never in the hero.
- **B is the safest single direction.** It is all photography, fits one ink
  duotone, and every plate carries a date. It also has the only Egypt photo
  (b09).
- **Strongest pairs:** a02 with b05 (photo, then painting: the record
  becomes the report); c04 next to the PDF seal; b04 then the live report in
  the history strip.
- **Gaps:** no open Egyptian modernist painting, no open Gulf photography,
  no open engraved tool plate at high resolution. These need the
  commissions and letters in BRIEF Option C (Egyptian illustrator; AUC Rare
  Books for Hassan Fathy drawings; a Gulf shoot day).
