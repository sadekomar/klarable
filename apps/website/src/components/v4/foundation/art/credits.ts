// The five pieces of art on /v4 (PAGE.md 6): files, sizes and credits. All public domain or CC0; each credit ships
// under its image (exactly as `credit`) and on /v4/credits (with licence and link). Files live in the folder of
// the package that shows them.

export type Art = {
  key: "heliopolis" | "talbot" | "woolworth" | "rizzuto" | "breitner" | "lachaise";
  /** the files, largest first, with their intrinsic sizes */
  files: readonly { src: string; width: number; height: number }[];
  /** the line under the image */
  credit: string;
  licence: string;
  link: string;
};

export const ART = {
  heliopolis: {
    key: "heliopolis",
    files: [
      { src: "/v4/opening/heliopolis-1934-1280.webp", width: 1280, height: 804 },
      { src: "/v4/opening/heliopolis-1934-640.webp", width: 640, height: 402 },
    ],
    credit: "American Colony Photo Dept., Heliopolis, Sharia Masr, 1934. Library of Congress.",
    licence: "No known restrictions on publication.",
    link: "https://www.loc.gov/item/2019713267/",
  },
  talbot: {
    key: "talbot",
    files: [
      { src: "/v4/sites/talbot-1844-1280.webp", width: 1280, height: 1066 },
      { src: "/v4/sites/talbot-1844-640.webp", width: 640, height: 533 },
    ],
    credit: "William Henry Fox Talbot, Nelson's Column under construction, 1844. The Met.",
    licence: "CC0.",
    link: "https://www.metmuseum.org/art/collection/search/289387",
  },
  woolworth: {
    key: "woolworth",
    files: [
      { src: "/v4/sites/woolworth-1912-1280.webp", width: 1280, height: 1840 },
      { src: "/v4/sites/woolworth-1912-640.webp", width: 640, height: 920 },
    ],
    credit: "Unknown photographer, Woolworth bldg. ironwork, 1912. Library of Congress.",
    licence: "No known restrictions on publication.",
    link: "https://www.loc.gov/item/90715771/",
  },
  rizzuto: {
    key: "rizzuto",
    files: [
      { src: "/v4/sites/rizzuto-1959-1280.webp", width: 1280, height: 1760 },
      { src: "/v4/sites/rizzuto-1959-640.webp", width: 640, height: 880 },
    ],
    credit: "Angelo Rizzuto, View of construction cranes next to a tall building, 1959. Library of Congress.",
    licence: "No known restrictions on publication.",
    link: "https://www.loc.gov/item/2020636691/",
  },
  breitner: {
    key: "breitner",
    files: [
      { src: "/v4/evening/breitner-wheelbarrow-1920.webp", width: 1920, height: 1289 },
      { src: "/v4/evening/breitner-wheelbarrow-960.webp", width: 960, height: 644 },
    ],
    credit: "George Hendrik Breitner, Building site with two workers at a wheelbarrow, c. 1898 to 1914. Rijksmuseum.",
    licence: "Public Domain Mark.",
    link: "https://www.rijksmuseum.nl/en/collection/RP-T-1949-176-2",
  },
  lachaise: {
    key: "lachaise",
    files: [
      { src: "/v4/closing/lachaise-account-book-1846-1280.webp", width: 1280, height: 1988 },
      { src: "/v4/closing/lachaise-account-book-1846-640.webp", width: 640, height: 994 },
    ],
    credit: "Jules-Edmond-Charles Lachaise, Interior Decorator's Account Book of Hours Spent, 1846. The Met.",
    licence: "CC0.",
    link: "https://www.metmuseum.org/art/collection/search/432618",
  },
} as const satisfies Record<Art["key"], Art>;

/** In the order they appear on the page. */
export const ART_ORDER = ["heliopolis", "breitner", "talbot", "woolworth", "rizzuto", "lachaise"] as const;
