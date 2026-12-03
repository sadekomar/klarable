import { ContactButton } from "@/components/site/contact-button";
import type { Placed as Member } from "@/components/crew3/stage";
import { Placed, Prop } from "./props";
import { CrewScene } from "./scene";
import { SampleButton } from "./sample";
import { V2 } from "./copy";

// Hero, Family's composition: a calm centred headline with the crew on both sides, each in a scatter of site
// props. The Closer stands alone on the left (the big character); the Chaser, Counter and the Planner (leaning
// across them) on the right. They drop onto their spots on load, one after another, then watch the cursor.
const LEFT: Member[] = [{ kind: "closer", x: 0, yaw: 16, pitch: 6 }];
const RIGHT: Member[] = [
  { kind: "chaser", x: -0.6, yaw: -14, pitch: 4 },
  { kind: "counter", x: 0.95, yaw: -18, pitch: 6 },
  { kind: "planner", x: 0, yaw: -10, pitch: 8, lintel: { left: "chaser", right: "chaser" } },
];
const PHONE: Member[] = [
  { kind: "chaser", x: -1.9, yaw: 14, pitch: 4, roll: 3 },
  { kind: "closer", x: -0.3, yaw: 12, pitch: 6 },
  { kind: "counter", x: 1.15, yaw: -16, pitch: 6, roll: 2 },
  { kind: "planner", x: 0, yaw: -8, pitch: 8, lintel: { left: "closer", right: "counter" } },
];

const Wall = ({ n, w }: { n: number; w: string }) => (
  <div className={`relative mx-auto -mt-1 flex gap-1 ${w}`}>
    {Array.from({ length: n }, (_, i) => <span key={i} className="h-6 flex-1 rounded-md bg-[#E4E9F0] shadow-[inset_0_-5px_0_#CBD3DE]" />)}
  </div>
);

export function Hero() {
  const words = V2.hero.h1.split(" ");
  return (
    <section aria-labelledby="hero-title" className="relative overflow-x-clip">
      <div className="relative mx-auto flex max-w-[1440px] flex-col items-center px-(--gutter) pt-10 pb-8 sm:pt-20 sm:pb-10 xl:min-h-[580px] xl:justify-center xl:pt-12">
        <div className="pointer-events-none absolute top-1/2 left-[1.5%] hidden w-[25%] -translate-y-[48%] xl:block" aria-hidden>
          <div className="relative">
            <span className="absolute top-[18%] left-[10%] size-[220px] rounded-full bg-[#EEF2F7]" />
            <span className="absolute top-[-4%] left-[62%] size-[110px] rounded-full bg-[#EEF2F7]" />
            <Placed kind="sparkle" x="2%" y="4%" size={34} delay={420} />
            <Placed kind="sparkle" x="60%" y="90%" size={26} delay={760} />
            <Placed kind="dot" x="90%" y="36%" size={16} color="#C45439" delay={500} />
            <Placed kind="trowel" x="2%" y="34%" size={52} rotate={-18} color="#F3B23E" delay={540} />
            <Placed kind="brick" x="2%" y="66%" size={58} rotate={-10} color="#C45439" delay={580} />
            <Placed kind="sparkle" x="88%" y="70%" size={22} color="#7AB3E0" delay={620} />
            <Placed kind="dot" x="22%" y="-2%" size={12} color="#F3B23E" delay={660} />
            <Placed kind="bolt" x="92%" y="56%" size={26} rotate={12} delay={700} />
            <Placed kind="check" x="10%" y="20%" size={24} delay={740} />
            <div className="pointer-events-auto relative flex justify-center pt-[22%]">
              <span className="pointer-events-none absolute top-[9%] left-1/2 z-10 -translate-x-[20%]" aria-hidden><span className="k-pop block" style={{ ["--d" as string]: "1100ms", ["--r" as string]: "-8deg" }}><Prop kind="hardhat" size={80} /></span></span>
              <CrewScene members={LEFT} size={190} entrance label="Closer, the crew's blue concrete block" />
            </div>
            <Wall n={3} w="w-[74%]" />
          </div>
        </div>

        <div className="pointer-events-none absolute top-1/2 right-[1%] hidden w-[29%] -translate-y-[46%] xl:block" aria-hidden>
          <div className="relative">
            <span className="absolute top-[22%] left-[14%] size-[230px] rounded-full bg-[#EEF2F7]" />
            <span className="absolute top-[0%] left-[64%] size-[100px] rounded-full bg-[#EEF2F7]" />
            <Placed kind="cone" x="4%" y="10%" size={40} rotate={-12} delay={440} />
            <Placed kind="clipboard" x="84%" y="4%" size={42} rotate={10} delay={480} />
            <Placed kind="plane" x="20%" y="-6%" size={48} rotate={-8} delay={520} />
            <Placed kind="sparkle" x="94%" y="40%" size={28} delay={560} />
            <Placed kind="sun" x="58%" y="-4%" size={30} delay={600} />
            <Placed kind="dot" x="10%" y="82%" size={14} color="#2D6AA3" delay={640} />
            <Placed kind="sparkle" x="6%" y="60%" size={20} color="#C45439" delay={680} />
            <Placed kind="hardhat" x="88%" y="64%" size={40} rotate={-12} color="#7AB3E0" delay={720} />
            <div className="pointer-events-auto relative flex justify-center pt-[24%]">
              <CrewScene members={RIGHT} size={180} entrance label="Chaser, Counter and Planner, the rest of the crew" />
            </div>
            <Wall n={5} w="w-[86%]" />
          </div>
        </div>

        {/* phones and tablets: the whole crew above the headline */}
        <div className="mb-6 flex w-full max-w-[360px] flex-col items-center xl:hidden">
          <CrewScene members={PHONE} size={70} entrance label="The Klarable crew" />
          <Wall n={7} w="w-full" />
        </div>

        <div className="relative z-10 flex max-w-[720px] flex-col items-center text-center">
          <h1 id="hero-title" className="font-display text-[clamp(2.4rem,1.4rem+3.6vw,4.25rem)] leading-[1.08] font-medium tracking-[-0.03em] text-balance">
            {words.map((w, i) => (
              <span key={i}>
                <span className="k-word" style={{ ["--d" as string]: `${i * 60}ms` }}>{w}</span>
                {i < words.length - 1 ? " " : ""}
              </span>
            ))}
          </h1>
          <p className="k-fade-up mt-5 max-w-[32rem] text-[17px] leading-[26px] text-text-2 sm:text-[19px] sm:leading-7" style={{ ["--d" as string]: "600ms" }}>
            {V2.hero.sub}
          </p>
          <div className="k-fade-up relative z-20 mt-7 flex flex-wrap items-center justify-center gap-3" style={{ ["--d" as string]: "660ms" }}>
            <ContactButton topic="Klarable Field" />
            <SampleButton label={V2.hero.try} />
          </div>
          <p className="k-fade-up mt-4 text-[16px] text-text-2" style={{ ["--d" as string]: "720ms" }}>{V2.hero.line}</p>
        </div>
      </div>
    </section>
  );
}
