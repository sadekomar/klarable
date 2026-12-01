import Image from "next/image";
import { Button } from "@/components/site/button";

// 404: one crew block, thinking, 64 px body height (file height = block x 2.75). COPY: draft.
export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-container flex-col items-center gap-6 px-(--gutter) py-(--section-lg) text-center">
      <Image src="/brand/crew/crew-thinking.svg" alt="Klarable crew block, thinking" width={224} height={176} className="h-[176px] w-auto" />
      <h1 className="font-display text-h1">This page isn&apos;t on the drawings.</h1>
      <p className="text-lead text-text-2">The link may be old, or the page has moved.</p>
      <Button href="/">Back to the home page</Button>
    </section>
  );
}
