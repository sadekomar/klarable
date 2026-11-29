import { Logo } from "./logo";
import { NAV, WALKTHROUGH_HREF } from "./site";

export function Header() {
  return (
    <header className="sticky top-0 z-50 px-3 pt-3 md:px-5 md:pt-4">
      <nav
        aria-label="Main"
        className="mx-auto flex h-14 max-w-[1400px] items-center justify-between rounded-full border border-line bg-surface/80 pr-2 pl-5 backdrop-blur-xl"
      >
        <a href="#top" className="text-[22px]" aria-label="Klarable home">
          <Logo />
        </a>
        <div className="hidden items-center gap-1 text-[15px] md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="press rounded-full px-4 py-2 text-body hover:bg-ink/[0.05] hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </div>
        <a
          href={WALKTHROUGH_HREF}
          className="press inline-flex h-10 items-center rounded-full bg-ink px-4 text-[14px] font-medium text-white hover:bg-ink/88"
        >
          Book a walkthrough
        </a>
      </nav>
    </header>
  );
}
