const VARIANTS = {
  primary: "bg-ink text-white hover:bg-ink/88",
  blue: "bg-blue text-white hover:bg-blue-dark",
  ghost: "border border-line-strong bg-surface/70 text-ink hover:bg-surface",
  inverse: "bg-white text-ink hover:bg-white/90",
} as const;

export function Button({
  href,
  variant = "primary",
  children,
}: {
  href: string;
  variant?: keyof typeof VARIANTS;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className={`press inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium ${VARIANTS[variant]}`}
    >
      {children}
    </a>
  );
}
