import { LiveBlock } from "@/components/crew/live-block";
import { Button } from "@/components/site/button";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";

// 404: the crew block, thinking. COPY: draft.
// It renders in the root layout only, so it brings the live header and footer itself.
export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="mx-auto flex max-w-container flex-col items-center gap-6 px-(--gutter) py-(--section-lg) text-center">
          <LiveBlock expression="thinking" burst={false} className="h-auto w-36" title="Klarable crew block, thinking" />
          <h1 className="font-display text-h1">This page isn&apos;t on the drawings.</h1>
          <p className="text-lead text-text-2">The link may be old, or the page has moved.</p>
          <Button href="/">Back to the home page</Button>
        </section>
      </main>
      <Footer />
    </>
  );
}
