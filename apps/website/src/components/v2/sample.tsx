"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ContactButton } from "@/components/site/contact-button";
import { PdfPage } from "./mocks";

/** "See a sample report": opens the full-size sample PDF in a dialog. Esc, Close or a click outside closes it. */
export function SampleButton({ label = "See a sample report" }: { label?: string }) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    if (open) dialog.current?.showModal();
    else dialog.current?.close();
  }, [open]);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="k-press inline-flex h-11 items-center rounded-full bg-surface px-5 text-ui-lg text-text shadow-[inset_0_0_0_2px_#1D2B45] transition-colors duration-(--duration-quick) ease-set hover:bg-[#F2F6FB]">
        {label}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === dialog.current && setOpen(false)}
        className="k-dialog m-auto max-h-[90vh] w-[min(640px,94vw)] overflow-y-auto rounded-2xl bg-surface p-0 backdrop:bg-[#1D2B45]/40"
      >
        <div className="p-5">
        <div className="mb-4 flex items-center justify-between gap-4">
          <p id={titleId} className="text-ui-lg">Sample daily report (sample data)</p>
          <button type="button" onClick={() => setOpen(false)} className="min-h-11 rounded-full px-4 text-ui hover:bg-[#F2F6FB]" autoFocus>Close</button>
        </div>
        <PdfPage large />
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-ui-lg">Want this from your own sites every evening?</p>
          <ContactButton topic="Klarable Field" onOpenChange={(o) => o && setOpen(false)} />
        </div>
        </div>
      </dialog>
    </>
  );
}
