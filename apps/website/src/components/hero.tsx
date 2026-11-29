import { Button } from "./button";
import { FieldPhone } from "./mocks/field-phone";
import { SalesBoard } from "./mocks/sales-board";
import { WALKTHROUGH_HREF } from "./site";

/**
 * The thesis on a drawing sheet: the headline sharpens into focus, and the
 * product screens sit on a blueprint grid with dimension marks, the way a
 * site office pins a drawing to the wall.
 */
export function Hero() {
  return (
    <section id="top" className="px-3 pt-4 md:px-5">
      <div className="blueprint relative mx-auto max-w-[1400px] overflow-hidden rounded-[28px] border border-line">
        <div className="grid items-center gap-12 px-6 pt-16 pb-10 md:px-12 md:pt-24 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:pb-20">
          <div className="flex flex-col gap-7">
            <p className="type-label text-blue">
              For construction, contracting and trading companies
            </p>
            <h1 className="type-display">
              Your company,
              <br />
              <span className="focus-in inline-block text-blue [--delay:150ms]">
                clear.
              </span>
            </h1>
            <p className="type-lead max-w-[520px] text-body">
              Every site report, quote and drawing in one place, so you see
              what is happening across the company today, not at the end of
              the month. Built inside companies that run on it every day.
            </p>
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <Button href={WALKTHROUGH_HREF}>Book a walkthrough</Button>
              <Button href="#products" variant="ghost">
                See the products
              </Button>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[640px] pb-6 sm:min-h-[580px] lg:pb-0">
            <Dimension />
            <div className="focus-in sm:pl-[228px] lg:-mr-28 [--delay:350ms]">
              <SalesBoard stages={3} className="hidden sm:block" />
            </div>
            <div className="focus-in mx-auto w-fit sm:absolute sm:top-16 sm:left-0 sm:mx-0 [--delay:550ms]">
              <FieldPhone />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** A drawing's dimension line over the board, in the sheet's own notation. */
function Dimension() {
  return (
    <div
      aria-hidden
      className="absolute -top-8 right-0 left-[228px] hidden items-center gap-2 font-mono text-[10px] text-blue/70 sm:flex"
    >
      <span className="h-2.5 w-px bg-blue/50" />
      <span className="h-px flex-1 bg-blue/40" />
      <span>SALES · TODAY</span>
      <span className="h-px flex-1 bg-blue/40" />
      <span className="h-2.5 w-px bg-blue/50" />
    </div>
  );
}
