import Image from "next/image";
import { ButtonLink } from "@landing/components/ui/Button";

const portraits = [
  { src: "/landing/portrait-nora.png", left: "left-[48px]" },
  { src: "/landing/portrait-maher.png", left: "left-[190px]" },
  { src: "/landing/portrait-adam.png", left: "left-[943px]" },
  { src: "/landing/portrait-sara.png", left: "left-[1085px]" },
];

export function FinalCta() {
  return (
    <section className="px-4 pt-8 pb-24 lg:px-12">
      <div className="theme-light relative flex min-h-[440px] flex-col items-center justify-center overflow-clip rounded-xl bg-gradient-to-b from-cream-50 to-cream-300 px-6 py-16 lg:block lg:h-[440px] lg:p-0">
        <div
          aria-hidden
          className="pointer-events-none absolute top-[220px] left-[380px] hidden h-[300px] w-[600px] lg:block"
        >
          <div className="absolute inset-[-46.67%_-23.33%]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/landing/glows/gold-cta.svg"
              alt=""
              className="block size-full max-w-none"
            />
          </div>
        </div>

        {/* The four agents, as in the Figma banner (positions are for a 1344 px banner). */}
        <div aria-hidden className="absolute inset-0 hidden lg:block">
          <div className="relative mx-auto h-full w-[1344px]">
            {portraits.map((p) => (
              <div
                key={p.src}
                className={`absolute top-[85.6px] h-[378.4px] w-[211.2px] overflow-clip ${p.left}`}
              >
                <Image
                  src={p.src}
                  alt=""
                  fill
                  sizes="212px"
                  className="max-w-none object-cover pointer-events-none"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex flex-col items-center gap-6 text-center lg:absolute lg:top-[132px] lg:left-1/2 lg:-translate-x-1/2">
          <h2 className="font-display text-[44px] leading-[1.05] font-medium tracking-[-1.5px] text-fg lg:w-[560px] lg:text-[60px] lg:leading-[60px] lg:tracking-[-1.8px]">
            Your team is ready.
          </h2>
          <p className="max-w-[460px] text-[16px] leading-6 text-fg-secondary">
            See a saved week for a café in Dubai, then approve it.
          </p>
          <ButtonLink href="/start" variant="accent" arrow>
            Try the preview
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
