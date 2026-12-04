import { LiveBlock } from "@/components/crew/live-block";
import { Button } from "@/components/site/button";

// 404: the crew block, thinking. COPY: draft.
export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-container flex-col items-center gap-6 px-(--gutter) py-(--section-lg) text-center">
      <LiveBlock expression="thinking" burst={false} className="h-auto w-36" title="Klarable crew block, thinking" />
      <h1 className="font-display text-h1">This page isn&apos;t on the drawings.</h1>
      <p className="text-lead text-text-2">The link may be old, or the page has moved.</p>
      <Button href="/">Back to the home page</Button>
    </section>
  );
}
