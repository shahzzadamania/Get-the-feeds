/**
 * Small status or category tag (Figma component 13500:2515). Never use a chip as a button.
 * tone "neutral" = dark sunken pill, "gold" = the light gold pill used on cream panels.
 */
export function Chip({
  text,
  tone = "neutral",
  showDot = false,
}: {
  text: string;
  tone?: "neutral" | "gold";
  showDot?: boolean;
}) {
  const toneClass =
    tone === "gold" ? "bg-gold text-on-accent" : "bg-sunken text-fg-secondary";
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[13px] leading-4 font-medium whitespace-nowrap ${toneClass}`}
    >
      {showDot && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/landing/dot.svg"
          alt=""
          aria-hidden
          width={8}
          height={8}
          className="block size-2 shrink-0"
        />
      )}
      {text}
    </span>
  );
}
