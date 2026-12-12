import Link from "next/link";
import { AgentAvatar } from "@landing/components/ui/AgentAvatar";
import { ButtonLink } from "@landing/components/ui/Button";
import { Chip } from "@landing/components/ui/Chip";
import { HeroVideo } from "./HeroVideo";

const trust = [
  "Built from real top videos",
  "You approve every video",
  "Nothing posted without your yes",
];

export function Hero() {
  return (
    <section className="flex flex-col items-center gap-16 px-6 pt-8 pb-24 lg:flex-row lg:px-24">
      <div className="flex w-full max-w-[620px] flex-col items-start gap-8 lg:min-w-0 lg:flex-1">
        <Chip text="For restaurants and cafés" />
        <h1 className="font-display text-[44px] leading-[1.05] font-medium tracking-[-1.5px] lg:text-[60px] lg:leading-[60px] lg:tracking-[-1.8px]">
          <span className="block text-fg">
            Know what works on Instagram and TikTok.
          </span>
          <span className="block text-fg-secondary">
            Post your version this week.
          </span>
        </h1>
        <p className="max-w-[600px] text-[20px] leading-[30px] tracking-[-0.1px] text-fg-secondary">
          Four AI agents study the videos winning in your sector, write the
          scripts, direct the shots and plan your week. You approve every video
          before it goes anywhere.
        </p>
        <div className="flex flex-wrap items-center gap-6">
          <ButtonLink href="/start" arrow>
            Try the preview
          </ButtonLink>
          <Link
            href="/start"
            className="text-[15px] leading-5 font-medium whitespace-nowrap text-fg-accent hover:underline"
          >
            See a sample week →
          </Link>
        </div>
        <p className="text-sm text-fg-secondary">
          Replaying a saved run · Example text and frames · Nothing is posted.
        </p>
        <ul className="flex w-full flex-wrap gap-x-6 gap-y-2 text-[13px] leading-4 font-medium">
          {trust.map((t) => (
            <li key={t} className="flex items-center gap-2">
              <span aria-hidden className="text-fg-positive">
                ✓
              </span>
              <span className="text-fg-secondary">{t}</span>
            </li>
          ))}
        </ul>
      </div>

      {/*
        Hero visual: the silent hero video in a rounded card (564 x 560).
        DEVIATION FROM FIGMA: in Figma the "Sample week" caption card overlays the bottom of the photo.
        Over the video it hid the Find / Understand / Create / Ship tracker, so the caption sits below the card instead.
      */}
      <div className="flex w-full max-w-[564px] flex-col gap-4 lg:min-w-0 lg:flex-1">
        <HeroVideo />
        <div className="flex items-center gap-4 overflow-clip rounded-lg border border-line bg-surface py-4 pl-4">
          <AgentAvatar agent="Maher" />
          <div className="flex flex-col gap-1 leading-5">
            <p className="text-[15px] font-medium whitespace-nowrap text-fg">
              Sample week · Café in Dubai
            </p>
            <p className="pr-4 text-[14px] text-fg-secondary">
              Maher studied [N] top videos · 7 ideas ready for your yes
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
