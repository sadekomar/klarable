import { Icon } from "@/components/brand/Icon";
import { CreditedPhoto } from "@/components/site/photo";
import { HOW } from "@/lib/copy";
import { PHOTOS } from "@/lib/photos";

const ICONS = ["works", "send", "daily-report"] as const;

// How it works: three steps, then two real site photos with their credits.
export function How() {
  return (
    <section id="how" aria-labelledby="how-title" className="scroll-mt-20 py-(--section-md)">
      <div className="mx-auto max-w-container-wide px-(--gutter)">
        {/* COPY: draft */}
        <h2 id="how-title" data-reveal className="max-w-2xl font-display text-h1 text-balance">
          {HOW.heading}
        </h2>
        <ol className="mt-12 grid gap-8 sm:grid-cols-3">
          {HOW.steps.map((s, i) => (
            <li key={s.title} data-reveal className="flex flex-col gap-3 border-t border-line pt-5">
              <div className="flex items-center gap-3 text-text-2">
                <Icon name={ICONS[i] ?? "works"} size={24} />
                <span className="text-ui tabular-nums">Step {i + 1}</span>
              </div>
              {/* COPY: draft */}
              <h3 className="text-h3 font-display">{s.title}</h3>
              <p className="text-body text-text-2">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-16 grid gap-6 md:grid-cols-12">
          <CreditedPhoto photo={PHOTOS.phone} crop="4x3" sizes="(min-width: 768px) 55vw, 100vw" className="md:col-span-7" />
          <CreditedPhoto photo={PHOTOS.plasterer} crop="4x5" sizes="(min-width: 768px) 38vw, 100vw" className="md:col-span-5" />
        </div>
      </div>
    </section>
  );
}
