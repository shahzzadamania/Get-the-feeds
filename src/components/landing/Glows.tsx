/**
 * Page-level purple and gold glows behind the dark sections (Figma frame 13651:7734, "Glow — …" layers).
 * They are decorative: aria-hidden, pointer-events-none, and sit behind all content.
 * Positions are the Figma coordinates inside a 1440 px column centred on the page. The two footer
 * glows are anchored to the bottom so they stay behind the footer whatever the page height is.
 */
type G = { src: string; cls: string; inset?: string };

const glows: G[] = [
  {
    src: "gold-hero-top",
    cls: "left-[160px] top-[80px] h-[640px] w-[1100px]",
    inset: "inset-[-34.38%_-20%]",
  },
  { src: "purple-hero", cls: "left-[630px] top-[-58px] h-[900px] w-[1100px]" },
  {
    src: "gold-hero-left",
    cls: "left-[-380px] top-[272px] h-[760px] w-[1000px]",
  },
  {
    src: "purple-proof",
    cls: "left-[-390px] top-[580px] h-[620px] w-[1100px]",
  },
  { src: "gold-proof", cls: "left-[760px] top-[610px] h-[620px] w-[1000px]" },
  {
    src: "purple-team",
    cls: "left-[-480px] top-[1466px] h-[800px] w-[1200px]",
  },
  { src: "gold-team", cls: "left-[770px] top-[1616px] h-[760px] w-[1100px]" },
  { src: "gold-footer", cls: "left-0 bottom-[-193px] h-[420px] w-[1400px]" },
  {
    src: "purple-footer",
    cls: "left-[880px] bottom-[-153px] h-[360px] w-[800px]",
  },
];

export function Glows() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block"
    >
      <div className="absolute top-0 left-1/2 h-full w-[1440px] -translate-x-1/2">
        {glows.map((g) => (
          <div key={g.src} className={`absolute ${g.cls}`}>
            {g.inset ? (
              <div className={`absolute ${g.inset}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/landing/glows/${g.src}.svg`}
                  alt=""
                  className="block size-full max-w-none"
                />
              </div>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={`/landing/glows/${g.src}.svg`}
                alt=""
                className="absolute block inset-0 size-full max-w-none"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
