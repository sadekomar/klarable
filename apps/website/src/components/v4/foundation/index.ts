// The foundation package (PAGE.md 10.2 and 10.3). Every other package imports shared code from here, and only
// these names.
export { tokens, PHONE_QUERY, PHONE_MAX, type Tokens } from "./tokens";
export {
  sampleDay,
  sampleDate,
  hhmm,
  months,
  pdfLabel,
  type SampleDate,
  type Month,
  type TradeKey,
  type OwnerSiteKey,
} from "./sample-day";
export { useReport } from "./use-report";
export {
  reportStore,
  START,
  SAMPLE_REPORT,
  PART_ORDER,
  lines,
  onSiteOf,
  equipmentOn,
  photoCountOf,
  weatherLine,
  windLine,
  testLine,
  tomorrowLine,
  type Report,
  type PartKey,
  type PartValues,
  type Line,
} from "./report";
export { WallProvider, useWall, type WallApi, type LaidWhat } from "./wall/provider";
export { WallBand, type WallBandProps } from "./wall/band";
export { BANDS, BAND_ORDER, type BandId, type Band } from "./wall/bands";
export * as wallGeometry from "./wall/wall";
export { PdfPage, Seal, PDF_BASE_WIDTH, PDF_RATIO, type PdfPageProps } from "./pdf/pdf-page";
export { Sketch, sketchName } from "./pdf/sketch";
export { Plate, Stamp, Sheet, type PlateProps, type SheetProps } from "./art/plate";
export { ART, ART_ORDER, type Art } from "./art/credits";
export { Header } from "./chrome/header";
export { Footer } from "./chrome/footer";
export { HOME, PRICING_SHIPS, EMAIL } from "./chrome/copy";
export { Section, type SectionProps } from "./section";
export { Placeholder } from "./placeholder";
export { default as text } from "./type.module.css";
