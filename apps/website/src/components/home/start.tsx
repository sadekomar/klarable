import { START } from "@/lib/copy";

// How a company starts with Klarable: three plain steps.
export function Start() {
  return (
    <section id="start" aria-labelledby="start-title" className="scroll-mt-20 py-(--section-md)">
      <div className="mx-auto max-w-container-wide px-(--gutter)">
        <h2 id="start-title" className="font-display text-h1">
          {START.heading}
        </h2>
        <p className="mt-3 text-lead text-text-2">{START.lead}</p>
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {START.steps.map((s, i) => (
            <li key={s.title} data-reveal className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-6">
              <span className="font-mono text-ui text-text-2 tabular-nums">{i + 1}</span>
              {/* COPY: draft */}
              <h3 className="text-h4 font-display">{s.title}</h3>
              <p className="text-ui text-text-2">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
