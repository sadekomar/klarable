import { Phone, Screen, SCREENS } from "@/components/field/phone";
import { BEFORE_ANYONE_ASKS, OWNERS } from "@/lib/copy";

// "Before anyone asks." (approved): the owner's side, on the real app. The period summary scrolls inside its phone.
// An owner's view, so no crew here (mascot-role.md).
export function Owners() {
  return (
    <section id="owners" aria-labelledby="owners-title" className="scroll-mt-20 bg-ground-2 py-(--section-lg)">
      <div className="mx-auto grid max-w-container-wide items-center gap-14 px-(--gutter) lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <h2 id="owners-title" className="font-display text-[clamp(2.5rem,1.6rem+3.6vw,5rem)] leading-[1.02] tracking-[-0.03em] text-balance">
            {BEFORE_ANYONE_ASKS}
          </h2>
          {/* COPY: draft */}
          <p className="max-w-[46ch] text-lead text-text-2">{OWNERS.lead}</p>
          <ul className="mt-4 flex flex-col gap-6">
            {OWNERS.points.map((p) => (
              <li key={p.title} data-reveal className="flex flex-col gap-1 border-t border-line pt-4">
                <h3 className="text-h4 font-display">{p.title}</h3>
                <p className="text-ui text-text-2">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex items-end justify-center gap-4 sm:gap-6 lg:col-span-7">
          <Phone className="hidden w-[44%] max-w-[300px] sm:block">
            <Screen src={SCREENS.manager.src} alt={SCREENS.manager.alt} sizes="300px" />
          </Phone>
          <figure className="flex w-[78%] max-w-[300px] flex-col items-center gap-3 sm:w-[44%]">
            <Phone className="w-full">
              <div className="absolute inset-0 overflow-y-auto overscroll-contain" tabIndex={0} aria-label="Period summary, scrollable">
                {/* eslint-disable-next-line @next/next/no-img-element -- a tall scrollable screenshot; lazy, fixed width */}
                <img src={SCREENS.summary.src} alt={SCREENS.summary.alt} loading="lazy" width={780} height={8420} className="block h-auto w-full" />
              </div>
            </Phone>
            <figcaption className="text-caption text-text-2">{OWNERS.hint}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
