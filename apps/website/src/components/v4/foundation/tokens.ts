// The v4 tokens as a typed object, for SVG and canvas code that cannot read CSS custom properties. Same values as
// tokens.css (PAGE.md 2.1); change both together. In DOM code prefer `var(--color-...)`.

export const PHONE_MAX = 767.98; // px; phone below 768
export const PHONE_QUERY = `(max-width: ${PHONE_MAX}px)`;

export const tokens = {
  color: {
    ground: "#FFFFFF",
    ground2: "#F6F7F8",
    line: "#E7E7E5",
    text: "#1D2B45",
    text2: "#556176",
    text3: "#7C8799",
    action: "#1D2B45",
    onAction: "#FFFFFF",
    link: "#2D6AA3",
    wall: "#E4E9F0",
    wallBed: "#CBD3DE",
    brand: "#7AB3E0",
    brandBed: "#5C9BD0",
    accent2: "#E6775A",
    ink900: "#1D2B45",
  },
  crew: {
    closer: "#2D6AA3",
    counter: "#F3B23E",
    chaser: "#C45439",
    planner: "#7AB3E0",
    sparkle: "#F3B23E",
  },
  type: {
    h1: { desktop: 56, phone: 36, line: 1.06, track: "-0.02em", weight: 600 },
    h2: { desktop: 44, phone: 30, line: 1.1, track: "-0.02em", weight: 600 },
    lead: { desktop: 19, phone: 17, line: 1.5, weight: 400 },
    body: { desktop: 17, phone: 16, line: 1.55, weight: 400 },
    h3: { desktop: 18, phone: 16, line: 1.35, weight: 600 },
    data: { desktop: 13, phone: 13, line: 1.45, weight: 400 },
  },
  layout: {
    container: 1200,
    measure: 680,
    gutter: { desktop: 32, phone: 16 },
    sectionPad: { desktop: 128, phone: 48 },
    radiusPanel: 24,
    radiusPaper: 2,
  },
  motion: {
    easeLay: "cubic-bezier(0.5, 0, 0.1, 1)",
    easeSet: "cubic-bezier(0.22, 1, 0.36, 1)",
    easeMove: "cubic-bezier(0.65, 0, 0.25, 1)",
    ui: 200,
    lay: 420,
    unit: 240,
    staggerUnit: 24,
    courseMax: 900, // a whole course is laid within this
    layDrop: 12,
    instantScrollSpeed: 1800, // px/s: faster than this, a course is simply there
  },
  wall: {
    desktop: { h: 32, joint: 3, unit: 61 }, // a course is 35 px
    phone: { h: 16, joint: 2, unit: 30 }, // a course is 18 px
  },
} as const;

export type Tokens = typeof tokens;
