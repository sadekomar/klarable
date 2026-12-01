// The licensed interim photos the site uses (brand/handoff/photography). Credit lines are verbatim from
// photography/CREDITS.md; every photo shows its line where it appears and on /credits.

export type Photo = {
  id: string;
  /** File stem in public/photos, without the crop suffix. */
  file: string;
  alt: string;
  place: string;
  licence: { name: string; url: string };
  credit: string;
};

export const PHOTOS = {
  frame: {
    id: "r13-01",
    file: "r13-01-frame-brick-infill-luxor",
    alt: "A concrete frame with brick infill going up, storey by storey, in Luxor, Egypt.",
    place: "Luxor, Egypt",
    licence: { name: "CC0", url: "https://creativecommons.org/publicdomain/zero/1.0/" },
    credit:
      "No credit required (CC0); credit as a courtesy: \"Photo: Warren LeMay from Chicago, IL, United States, Wikimedia Commons, CC0\", graded and cropped by Klarable.",
  },
  phone: {
    id: "r13-24",
    file: "r13-24-phone-dusty-hands",
    alt: "A construction worker's dusty hands holding a phone on site.",
    place: "Mumbai, India",
    licence: { name: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/" },
    credit:
      "Photo: Victorgrigas, \"Mumbai Construction worker cellphone November 2011 -47 closeup.jpg\", Wikimedia Commons, CC BY-SA 3.0, graded and cropped by Klarable. Share-alike: the graded file is offered under the same licence.",
  },
  mason: {
    id: "r13-14",
    file: "r13-14-mason-laying-block-hivis",
    alt: "A mason in a high-visibility vest lays a concrete block.",
    place: "Abidjan, Ivory Coast",
    licence: { name: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
    credit:
      "Photo: Metchyves, \"Maçon 6.jpg\", Wikimedia Commons, CC BY-SA 4.0, graded and cropped by Klarable. Share-alike: the graded file is offered under the same licence.",
  },
  plasterer: {
    id: "r13-17",
    file: "r13-17-plasterer-gondola-egypt",
    alt: "A builder works from a gondola on the face of a building in Shubrakhit, Egypt.",
    place: "Shubrakhit, Beheira, Egypt",
    licence: { name: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
    credit:
      "Photo: Ibrahim El-Mezayen, \"A builder in Shubrakhit, Egypt.jpg\", Wikimedia Commons, CC BY-SA 4.0, graded and cropped by Klarable. Share-alike: the graded file is offered under the same licence.",
  },
  briefing: {
    id: "r13-21",
    file: "r13-21-crew-briefing-doha",
    alt: "A site crew in hard hats and vests meets on the job in Doha, Qatar.",
    place: "Onaiza, Doha, Qatar",
    licence: { name: "CC BY-SA 2.0", url: "https://creativecommons.org/licenses/by-sa/2.0/" },
    credit:
      "Photo: Michael Coghlan @ Flickr, \"Construction laborers having an on the job meeting in Onaiza Qatar.jpg\", Wikimedia Commons, CC BY-SA 2.0, graded and cropped by Klarable. Share-alike: the graded file is offered under the same licence.",
  },
} satisfies Record<string, Photo>;

export type Crop = "3x2" | "4x3" | "4x5";

export const src = (p: Photo, crop: Crop) => `/photos/${p.file}-${crop}.jpg`;
