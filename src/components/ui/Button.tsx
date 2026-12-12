import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Pill button (Figma component 13500:2501).
 * primary = the main action on a surface (one per view); accent (Signal purple) = the single
 * highest-intent CTA on a page; secondary and ghost for everything else.
 */
export type ButtonVariant = "primary" | "accent" | "secondary" | "ghost";

const base =
  "inline-flex items-center gap-2 rounded-full px-6 py-3 text-[15px] leading-5 font-medium whitespace-nowrap transition-colors";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-action-primary text-fg-inverse hover:bg-action-primary-hover",
  accent: "bg-action-accent text-on-accent hover:bg-action-accent-hover",
  secondary: "bg-action-secondary border border-line-strong text-fg",
  ghost: "border border-line-strong text-fg",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  arrow?: boolean;
  className?: string;
}) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      <span>{children}</span>
      {arrow && <span aria-hidden>→</span>}
    </Link>
  );
}

/** Non-interactive look-alike, for illustrations such as the approval card preview. */
export function ButtonPreview({
  children,
  variant = "primary",
}: {
  children: ReactNode;
  variant?: ButtonVariant;
}) {
  return <span className={`${base} ${variants[variant]}`}>{children}</span>;
}
