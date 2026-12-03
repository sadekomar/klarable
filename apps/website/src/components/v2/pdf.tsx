"use client";

import { useEffect, useRef, useState } from "react";
import type { CrewHandle, Placed as Member } from "@/components/crew3/stage";
import { ContactButton } from "@/components/site/contact-button";
import { MailWindow, PdfPage } from "./mocks";
import { Prop } from "./props";
import { CrewScene } from "./scene";
import { SampleButton } from "./sample";
import { V2 } from "./copy";

// "A PDF every evening." Once, when the card is half in view: the Closer hops (300 ms), the "Sent" seal lands on
// the page (560 ms), a paper plane flies from the page to the inbox along a path measured from where they really
// are, the new email slides in, and he's happy.
const CLOSER: Member[] = [{ kind: "closer", x: 0, yaw: 18, pitch: 6 }];
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function Pdf() {
  const [stage, setStage] = useState<0 | 1 | 2 | 3>(0);
  const [path, setPath] = useState("");
  const crew = useRef<CrewHandle>(null);
  const card = useRef<HTMLDivElement>(null);
  const mail = useRef<HTMLDivElement>(null);
  const page = useRef<HTMLDivElement>(null);

  const play = async () => {
    const el = card.current;
    if (!el || !mail.current || !page.current) return;
    {
      const c = crew.current;
      await wait(300);
      c?.hop("closer", 0.2);
      await wait(260);
      setStage(1);
      await wait(300);
      const cb = el.getBoundingClientRect(), mb = mail.current.getBoundingClientRect(), pb = page.current.getBoundingClientRect();
      const sx = pb.left - cb.left + pb.width * 0.3, sy = pb.top - cb.top + pb.height * 0.25;
      const ex = mb.left - cb.left + mb.width * 0.5, ey = mb.top - cb.top + 28;
      setPath(`path('M ${sx} ${sy} C ${sx - 40} ${sy - 140}, ${ex + 120} ${ey + 40}, ${ex} ${ey}')`);
      setStage(2);
      await wait(1100);
      setStage(3);
      c?.setExpression("closer", "happy", 1300);
    }
  };
  const again = async () => { setStage(0); setPath(""); await wait(250); play(); };

  useEffect(() => {
    const el = card.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect();
      play();
    }, { threshold: 0.7 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section aria-labelledby="pdf-title" className="py-[clamp(4rem,2.5rem+5vw,7rem)]">
      <div className="mx-auto grid max-w-[1120px] items-center gap-12 px-(--gutter) lg:grid-cols-12 lg:gap-8">
        <div ref={card} className="relative overflow-hidden rounded-[28px] bg-[#F5F7FA] lg:col-span-7">
          <div className="relative h-[460px] sm:h-[560px]">
            <div ref={mail} className="absolute top-6 left-5 w-[78%] sm:top-8 sm:left-8 sm:w-[52%]">
              <MailWindow arrived={stage >= 3} />
            </div>
            <div ref={page} className="absolute right-3 bottom-3 w-[56%] rotate-2 sm:right-6 sm:bottom-4 sm:w-[38%]">
              <div className="relative">
                <PdfPage />
                {stage >= 1 ? (
                  <span className="k-stamp absolute right-[6%] bottom-[16%] grid size-[20%] place-items-center rounded-full border-[3px] border-[#2D6AA3] bg-surface/80 text-[11px] font-semibold tracking-wide text-[#2D6AA3]">SENT</span>
                ) : null}
              </div>
            </div>
            {stage === 2 && path ? (
              <span className="k-plane absolute top-0 left-0" style={{ offsetPath: path }} aria-hidden>
                <Prop kind="plane" size={40} />
              </span>
            ) : null}
            <span className="pointer-events-none absolute bottom-[42%] left-[30%] hidden sm:block" aria-hidden><Prop kind="sparkle" size={24} /></span>
            <span className="pointer-events-none absolute bottom-[8%] left-[38%] hidden sm:block" aria-hidden><Prop kind="check" size={28} /></span>
            <div className="absolute -bottom-2 -left-6 z-20 flex origin-bottom-left scale-[0.55] flex-col items-center sm:scale-100">
              <CrewScene members={CLOSER} size={200} handle={crew} label="Closer, who sends the report" />
              <div className="flex w-[70%] gap-1">
                {[0, 1].map((k) => <span key={k} className="h-6 flex-1 rounded-md bg-[#E4E9F0] shadow-[inset_0_-5px_0_#CBD3DE]" />)}
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-5 lg:col-span-5">
          <h2 id="pdf-title" className="font-display text-[clamp(2rem,1.3rem+2.6vw,3rem)] leading-[1.05] font-medium tracking-[-0.03em]">{V2.pdf.h2}</h2>
          <p className="max-w-[30rem] text-[17px] leading-[26px] text-text-2 sm:text-[19px] sm:leading-7">{V2.pdf.lead}</p>
          <ul className="mt-1 flex flex-col gap-3">
            {V2.pdf.points.map((p) => (
              <li key={p} className="flex items-center gap-3 text-[17px] text-text">
                <Prop kind="check" size={22} color="#7AB3E0" />
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap gap-3">
            <ContactButton topic="Klarable Field" />
            <SampleButton />
          </div>
          <button type="button" onClick={again} className={`min-h-11 self-start text-[16px] text-link underline underline-offset-4 ${stage === 3 ? "" : "invisible"}`} tabIndex={stage === 3 ? 0 : -1}>Send it again</button>
        </div>
      </div>
    </section>
  );
}
