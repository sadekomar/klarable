import Link from "next/link";
import { ContactButton } from "@/components/site/contact-button";
import type { Placed as Member } from "@/components/crew3/stage";
import { Placed } from "./props";
import { CrewScene } from "./scene";
import { V2 } from "./copy";

// Hero, Family's composition: a calm centred headline with the crew on both sides. The Closer stands alone on
// the left (the big character); the Chaser, Counter and the Planner (leaning across them) on the right. They
// drop onto their spots on load, then watch the cursor.
const LEFT: Member[] = [{ kind: "closer", x: 0, yaw: 16, pitch: 6 }];
const RIGHT: Member[] = [
  { kind: "chaser", x: -0.95, yaw: -14, pitch: 4, roll: -4 },
  { kind: "counter", x: 0.62, yaw: -18, pitch: 6, roll: 2 },
  { kind: "planner", x: 0, yaw: -10, pitch: 8, lintel: { left: "chaser", right: "counter" } },
];

export function Hero() {
  const words = V2.hero.h1.split(" ");
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="relative mx-auto flex min-h-[min(860px,calc(100svh-72px))] max-w-[1440px] flex-col items-center justify-center px-(--gutter) py-16 lg:py-10">
        {/* left: the Closer on a short wall stub, with props */}
        <div className="pointer-events-none absolute top-1/2 left-[2%] hidden w-[26%] -translate-y-[46%] lg:block xl:left-[4%]" aria-hidden>
          <div className="relative">
            <span className="absolute inset-x-[8%] top-[6%] bottom-[18%] rounded-full bg-[#F0F3F7]" />
            <Placed kind="sparkle" x="4%" y="2%" size={34} delay={420} />
            <Placed kind="hardhat" x="70%" y="0%" size={58} rotate={14} delay={480} />
            <Placed kind="dot" x="88%" y="40%" size={18} color="#C45439" delay={520} />
            <Placed kind="brick" x="-4%" y="58%" size={64} rotate={-10} delay={560} />
            <Placed kind="sparkle" x="84%" y="70%" size={22} color="#7AB3E0" delay={600} />
            <div className="pointer-events-auto relative flex justify-center pt-[16%]">
              <CrewScene members={LEFT} size={250} entrance label="Closer, the crew's blue concrete block" />
            </div>
            <div className="relative mx-auto -mt-1 flex w-[78%] gap-1">
              {[0, 1, 2].map((i) => <span key={i} className="h-7 flex-1 rounded-md bg-[#E4E9F0] shadow-[inset_0_-6px_0_#CBD3DE]" />)}
            </div>
          </div>
        </div>

        {/* right: Chaser, Counter and the Planner leaning across them, on a wall course, with props */}
        <div className="pointer-events-none absolute top-1/2 right-[1%] hidden w-[28%] -translate-y-[44%] lg:block xl:right-[3%]" aria-hidden>
          <div className="relative">
            <span className="absolute inset-x-[10%] top-[4%] bottom-[20%] rounded-full bg-[#F0F3F7]" />
            <Placed kind="cone" x="2%" y="6%" size={40} rotate={-12} delay={440} />
            <Placed kind="clipboard" x="82%" y="2%" size={44} rotate={10} delay={500} />
            <Placed kind="plane" x="12%" y="-6%" size={48} rotate={-8} delay={540} />
            <Placed kind="sparkle" x="94%" y="44%" size={28} delay={580} />
            <Placed kind="check" x="-2%" y="56%" size={30} delay={620} />
            <div className="pointer-events-auto relative flex justify-center pt-[22%]">
              <CrewScene members={RIGHT} size={150} entrance label="Chaser, Counter and Planner, the rest of the crew" />
            </div>
            <div className="relative mx-auto -mt-1 flex w-[86%] gap-1">
              {[0, 1, 2, 3, 4].map((i) => <span key={i} className="h-6 flex-1 rounded-md bg-[#E4E9F0] shadow-[inset_0_-5px_0_#CBD3DE]" />)}
            </div>
          </div>
        </div>

        {/* the words */}
        <div className="relative z-10 flex max-w-[600px] flex-col items-center text-center">
          <h1 id="hero-title" className="font-display text-[clamp(2.6rem,1.5rem+4vw,4.5rem)] leading-[1.04] font-medium tracking-[-0.025em] text-balance">
            {words.map((w, i) => (
              <span key={i}>
                <span className="k-word" style={{ ["--d" as string]: `${i * 70}ms` }}>
                  {w}
                </span>
                {i < words.length - 1 ? " " : ""}
              </span>
            ))}
          </h1>
          <p className="k-fade-up mt-6 max-w-[30rem] text-[19px] leading-7 text-text-2" style={{ ["--d" as string]: "700ms" }}>
            {V2.hero.sub}
          </p>
          <div className="k-fade-up mt-8 flex flex-wrap items-center justify-center gap-3" style={{ ["--d" as string]: "760ms" }}>
            <ContactButton topic="Klarable Field" />
            <Link href="/#try" className="k-press inline-flex h-11 items-center rounded-full bg-surface px-5 text-ui-lg text-text shadow-[inset_0_0_0_2px_#1D2B45] transition-colors duration-(--duration-quick) ease-set hover:bg-[#F2F6FB]">
              {V2.hero.try}
            </Link>
          </div>
          <p className="k-fade-up mt-5 text-[16px] text-text-2" style={{ ["--d" as string]: "820ms" }}>{V2.hero.line}</p>
        </div>

        {/* phones: the crew in a row under the words */}
        <div className="relative mt-12 flex w-full max-w-[420px] items-end justify-center gap-2 lg:hidden" aria-hidden>
          <CrewScene members={LEFT} size={92} entrance />
          <CrewScene members={RIGHT} size={70} entrance />
        </div>
      </div>
    </section>
  );
}
