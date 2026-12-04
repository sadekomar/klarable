import type { Metadata } from "next";
import { ART, ART_ORDER, Section, text } from "@/components/v4/foundation";

// The five pieces of art on /v4 (PAGE.md 6), with licence and source. Moves to /credits when v4 ships at /.
export const metadata: Metadata = {
  title: "Credits",
  robots: { index: false, follow: false },
};

export default function CreditsPage() {
  return (
    <Section id="credits" labelledBy="credits-h">
      <h1 id="credits-h" className={text.h2}>
        Credits.
      </h1>
      <ul style={{ listStyle: "none", padding: 0, margin: "32px 0 0", display: "grid", gap: 24, maxWidth: "var(--measure)" }}>
        {ART_ORDER.map((k) => {
          const a = ART[k];
          return (
            <li key={k}>
              <p className={text.body}>{a.credit}</p>
              <p className={text.data} style={{ margin: "4px 0 0", color: "var(--color-text-2)" }}>
                {a.licence}{" "}
                <a className={text.link} href={a.link}>
                  {a.link.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")}
                </a>
              </p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
