import { FACTS } from "@/lib/copy";

// Four plain facts about Klarable Field, each true of the app today. Aave's stat row, without invented numbers.
export function Facts() {
  return (
    <section aria-label="Klarable Field in four facts" className="border-y border-line">
      <ul className="mx-auto grid max-w-container-wide grid-cols-2 px-(--gutter) lg:grid-cols-4">
        {FACTS.map((f, i) => (
          <li key={f.title} className={`flex flex-col gap-2 py-8 ${i % 2 ? "border-l border-line pl-6" : "pr-6"} ${i > 1 ? "border-t border-line lg:border-t-0" : ""} lg:pr-6 ${i > 0 ? "lg:border-l lg:border-line lg:pl-6" : "lg:pl-0"}`}>
            {/* COPY: draft */}
            <p className="font-display text-h3">{f.title}</p>
            <p className="text-ui text-text-2">{f.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
