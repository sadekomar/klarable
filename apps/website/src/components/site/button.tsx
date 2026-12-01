import Link from "next/link";
import type { ComponentProps } from "react";

// Buttons are ink with cream labels; the secondary is surface with an input-grey edge (tokens/colour.md).
const base =
  "k-press inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-ui-lg whitespace-nowrap transition-colors duration-(--duration-quick) ease-set";

const variants = {
  primary: "bg-action text-on-action hover:bg-action-hover active:bg-action-pressed",
  secondary: "border border-border-input bg-surface text-text hover:bg-ground-2",
};

type Props = ComponentProps<typeof Link> & { variant?: keyof typeof variants };

export function Button({ variant = "primary", className = "", ...rest }: Props) {
  return <Link className={`${base} ${variants[variant]} ${className}`} {...rest} />;
}
