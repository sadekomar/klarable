"use client";

import { useEffect, useRef, useState } from "react";
import type { CrewHandle, Placed as Member } from "@/components/crew3/stage";
import { MailWindow, PdfPage } from "./mocks";
import { Prop } from "./props";
import { CrewScene } from "./scene";
import { V2 } from "./copy";

// "A PDF every evening." Once, when the card is half in view: the Closer stamps the page (a small "Sent" seal
// lands on it), a paper plane flies from the page to the inbox, the new email slides in, and he's happy.
const CLOSER: Member[] = [{ kind: "closer", x: 0, yaw: 18, pitch: 6 }];
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function Pdf() {
  const [stage, setStage] = useState<0 | 1 | 2 | 3>(0); // 0 idle, 1 stamped, 2 flying, 3 arrived
  const [open, setOpen] = useState(false);
  const crew = useRef<CrewHandle>(null);
  const card = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = card.current;
    if (!el) return;
    const io = new IntersectionObserver(async ([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect();
      const c = crew.current;
      await wait(300);
      c?.hop("closer", 0.18);
      await wait(520);
      setStage(1);
      await wait(260);
      setStage(2);
      await wait(1100);
      setStage(3);
      c?.setExpression("closer", "happy", 1200);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (open) dialog.current?.showModal();
    else dialog.current?.close();
  }, [open]);

  return (
    <section aria-labelledby="pdf-title" className="py-[clamp(5rem,3rem+6vw,8rem)]">
      <div className="mx-auto grid max-w-[1120px] items-center gap-12 px-(--gutter) lg:grid-cols-12 lg:gap-8">
        <div ref={card} className="relative overflow-hidden rounded-[28px] bg-[#F5F7FA] lg:col-span-7 lg:h-[600px]">
          <div className="relative h-[480px] sm:h-[560px] lg:h-full">
            <div className="absolute top-8 left-6 w-[72%] sm:left-10 sm:w-[66%]">
              <MailWindow arrived={stage >= 3} />
            </div>
            <div className="absolute right-[-4%] bottom-[-14%] w-[52%] rotate-2 sm:w-[44%]">
              <div className="relative">
                <PdfPage />
                {stage >= 1 ? (
                  <span className="k-stamp absolute top-[8%] right-[8%] grid size-[22%] place-items-center rounded-full border-[3px] border-[#2D6AA3] text-[clamp(9px,1vw,13px)] font-semibold tracking-wide text-[#2D6AA3]">SENT</span>
                ) : null}
              </div>
            </div>
            {stage === 2 ? (
              <span className="k-plane absolute top-0 left-0" style={{ offsetPath: "path('M 520 330 C 470 200, 360 120, 240 70')" }} aria-hidden>
                <Prop kind="plane" size={40} />
              </span>
            ) : null}
            <div className="absolute bottom-0 left-4 flex flex-col items-center sm:left-10">
              <CrewScene members={CLOSER} size={150} handle={crew} label="Closer, who sends the report" />
              <div className="flex w-[70%] gap-1">
                {[0, 1].map((k) => <span key={k} className="h-6 flex-1 rounded-md bg-[#E4E9F0] shadow-[inset_0_-5px_0_#CBD3DE]" />)}
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-5 lg:col-span-5">
          <h2 id="pdf-title" className="font-display text-[clamp(2rem,1.3rem+2.6vw,3rem)] leading-[1.08] font-medium tracking-[-0.02em]">{V2.pdf.h2}</h2>
          <p className="max-w-[30rem] text-[19px] leading-7 text-text-2">{V2.pdf.lead}</p>
          <ul className="mt-2 flex flex-col gap-3">
            {V2.pdf.points.map((p) => (
              <li key={p} className="flex items-center gap-3 text-[17px] text-text">
                <Prop kind="check" size={22} color="#7AB3E0" />
                {p}
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => setOpen(true)} className="k-press mt-3 inline-flex h-12 w-fit items-center rounded-full bg-surface px-6 text-ui-lg text-text shadow-[inset_0_0_0_2px_#1D2B45] hover:bg-[#F2F6FB]">
            {V2.pdf.sample}
          </button>
        </div>
      </div>
      <dialog ref={dialog} onClose={() => setOpen(false)} onClick={(e) => e.target === dialog.current && setOpen(false)} className="m-auto w-[min(560px,92vw)] rounded-2xl bg-surface p-4 backdrop:bg-[#1D2B45]/40">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-ui-lg">Sample daily report (sample data)</p>
          <button type="button" onClick={() => setOpen(false)} className="rounded-full px-3 py-1 text-ui hover:bg-[#F2F6FB]" autoFocus>Close</button>
        </div>
        <PdfPage className="text-[13px]" />
      </dialog>
    </section>
  );
}
