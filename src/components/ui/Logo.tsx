import Link from "next/link";

/**
 * Natashh logo (Figma component 13500:2584). The N mark IS the first letter, so the
 * wordmark beside it reads "atashh". Never set the full word "natashh" next to the mark.
 */
export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link
      href={href}
      aria-label="Natashh, home"
      className="flex items-baseline gap-1"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/landing/n-mark.svg"
        alt=""
        aria-hidden
        width={30.33}
        height={24}
        className="block h-[24px] w-[30.33px] shrink-0"
      />
      <span
        aria-hidden
        className="font-display text-[34px] font-bold leading-[normal] tracking-[-1.7px] whitespace-nowrap text-fg"
      >
        atashh
      </span>
    </Link>
  );
}
