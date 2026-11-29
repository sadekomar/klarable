/**
 * The Klarable mark: two rings that overlap, with the lens between them
 * filled. Two views of the company (the office and the site) and the place
 * where they meet is the clear one. The lens is also the optics of clarity.
 *
 * Geometry (viewBox 40 x 28): circles of r 11 at x 14 and x 26 meet at
 * x 20, y 14 +/- sqrt(11^2 - 6^2) = 14 +/- 9.22.
 */
export function Mark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 28"
      className={className}
      aria-hidden
      fill="none"
    >
      <path
        d="M20 4.78A11 11 0 0 1 20 23.22A11 11 0 0 1 20 4.78Z"
        fill="var(--color-blue)"
      />
      <circle cx="14" cy="14" r="11" stroke="currentColor" strokeWidth="2.4" />
      <circle cx="26" cy="14" r="11" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="Klarable"
      className={`inline-flex items-center gap-2 select-none ${className}`}
    >
      <Mark className="h-[1.15em] w-auto" />
      <span
        aria-hidden
        className="font-display leading-none font-semibold tracking-[-0.035em]"
      >
        klarable
      </span>
    </span>
  );
}
