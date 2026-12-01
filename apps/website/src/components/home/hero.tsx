import { getImageProps } from "next/image";
import { Button } from "@/components/site/button";
import { PhotoCredit } from "@/components/site/photo";
import { Wall } from "@/components/brand/Wall";
import { Icon } from "@/components/brand/Icon";
import { CTA_HREF, CTA_LABEL, DESCRIPTOR, HERO, HERO_HEADLINE, MARKET_LINE } from "@/lib/copy";
import { PHOTOS, src } from "@/lib/photos";
import { REPORT, SAMPLE_DAY } from "@/lib/sample";

// Hero: headline (placeholder until Omar picks), the factual descriptor as the sub-line, a real site photo on
// its own panel, and the wall under it with today's one Sky unit. No crew above the fold (BRAND.md rule 8).
export function Hero() {
  const photo = PHOTOS.frame;
  return (
    <section aria-labelledby="hero-title" className="overflow-hidden">
      <div className="mx-auto grid max-w-container-wide items-center gap-12 px-(--gutter) pt-12 pb-10 md:pt-16 lg:grid-cols-12 lg:gap-8 lg:pt-20">
        <div className="flex flex-col gap-7 lg:col-span-5">
          {HERO_HEADLINE ? (
            <h1 id="hero-title" className="font-display text-display text-balance">
              {HERO_HEADLINE}
            </h1>
          ) : (
            <div className="k-placeholder flex flex-col gap-3 px-5 py-6">
              <h1 id="hero-title" className="font-display text-display text-text-3">
                Hero headline
              </h1>
              <p className="text-caption">
                Placeholder: Omar picks the hero headline (approved-copy.md). Set HERO_HEADLINE in src/lib/copy.ts.
              </p>
            </div>
          )}
          <p className="max-w-[40ch] text-lead text-text-2">
            {DESCRIPTOR} {MARKET_LINE}
          </p>
          <div className="flex flex-wrap gap-3">
            {/* COPY: draft (both labels) */}
            <Button href={CTA_HREF}>{CTA_LABEL}</Button>
            <Button href="/#field" variant="secondary">
              {HERO.secondary}
            </Button>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-ground-2 sm:aspect-[3/2]">
              <HeroPicture />
            </div>
            <ReportCard />
          </div>
          <p className="mt-3 text-caption text-text-2">
            <PhotoCredit photo={photo} />
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-container-wide px-(--gutter)">
        <Wall
          W={1296}
          h={30}
          rows={3}
          today={11}
          line
          title="A wall of working days. The last unit laid, in sky blue, is today."
          className="block h-auto w-full"
        />
      </div>
    </section>
  );
}

/** A product card on a solid surface beside the photo (never text straight on a photo). Sample data. */
function ReportCard() {
  return (
    <div className="absolute right-3 bottom-3 left-3 rounded-lg border border-line bg-surface p-4 shadow-md sm:right-5 sm:bottom-5 sm:left-auto sm:w-80">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 text-success-text">
          <Icon name="send" size={20} />
        </span>
        <div className="flex min-w-0 flex-col gap-0.5">
          <p className="text-ui-lg">
            Report sent, <time className="font-mono">{REPORT.sentAt}</time>
          </p>
          <p className="text-ui text-text-2">
            {REPORT.site} · {REPORT.people.reduce((n, p) => n + p.count, 0)} people · {REPORT.photos} photos
          </p>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-line pt-3 text-caption text-text-2">
        <span>{SAMPLE_DAY.label}</span>
        <span>Sample data</span>
      </div>
    </div>
  );
}

/** Art direction: the 4:5 crop on phones, the 3:2 crop from sm up (photography/README.md). The LCP image. */
function HeroPicture() {
  const photo = PHOTOS.frame;
  const common = { alt: photo.alt, fill: true, preload: true, fetchPriority: "high" as const };
  const {
    props: { srcSet: mobile },
  } = getImageProps({ ...common, src: src(photo, "4x5"), sizes: "100vw" });
  const { props: desktop } = getImageProps({
    ...common,
    src: src(photo, "3x2"),
    sizes: "(min-width: 1360px) 760px, (min-width: 1024px) 56vw, 100vw",
  });
  return (
    <picture>
      <source media="(max-width: 639px)" srcSet={mobile} sizes="100vw" />
      <img {...desktop} alt={photo.alt} className="object-cover" />
    </picture>
  );
}
