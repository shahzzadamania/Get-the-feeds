import { ButtonPreview } from "@landing/components/ui/Button";
import { Chip } from "@landing/components/ui/Chip";

export function YouApprove() {
  return (
    <section id="you-approve" className="scroll-mt-6 px-4 py-8 lg:px-12">
      <div className="theme-light relative flex flex-col items-center gap-16 overflow-clip rounded-xl bg-gradient-to-b from-cream-200 to-cream-50 px-6 py-24 lg:flex-row lg:px-12">
        <div
          aria-hidden
          className="pointer-events-none absolute top-[140px] left-[-160px] hidden h-[360px] w-[520px] lg:block"
        >
          <div className="absolute inset-[-44.44%_-30.77%]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/landing/glows/gold-panel.svg"
              alt=""
              className="block size-full max-w-none"
            />
          </div>
        </div>
        <div className="relative flex w-full flex-col gap-4 lg:w-[520px] lg:shrink-0">
          <p className="text-[11px] leading-[14px] font-semibold tracking-[1.32px] whitespace-nowrap text-fg-accent uppercase">
            You stay in charge
          </p>
          <h2 className="font-display text-[32px] leading-[36px] font-medium tracking-[-0.8px] text-fg lg:text-[40px] lg:leading-[44px]">
            Every idea comes with its reasons.
          </h2>
          <p className="text-[20px] leading-[30px] tracking-[-0.1px] text-fg-secondary">
            See the real videos behind each idea, then approve, edit or skip.
            Nothing is posted until you say yes.
          </p>
        </div>

        {/* Static illustration of an approval card (the real queue is screen S6). */}
        <div
          role="img"
          aria-label="Example approval card: Day 3, The 15-second breakfast reveal, with Approve, Edit and Skip"
          className="relative flex w-full min-w-px flex-1 flex-col items-start gap-6 rounded-lg border border-line bg-raised p-8"
        >
          <div className="flex w-full items-center justify-between gap-4">
            <p className="text-[11px] leading-[14px] font-semibold tracking-[1.32px] text-fg-muted uppercase">
              Day 3 · Behind the kitchen
            </p>
            <Chip text="Based on [N] videos" tone="gold" />
          </div>
          <p className="font-display text-[28px] leading-8 font-medium tracking-[-0.42px] text-fg">
            The 15-second breakfast reveal
          </p>
          <p className="text-[16px] leading-6 text-fg-secondary">
            Why it should work: this format got [N]× more views than the
            account&apos;s size would suggest. Hook in the first second, one
            clean shot, text added in editing.
          </p>
          <div className="flex items-start gap-3">
            <ButtonPreview>Approve</ButtonPreview>
            <ButtonPreview variant="secondary">Edit</ButtonPreview>
            <ButtonPreview variant="ghost">Skip</ButtonPreview>
          </div>
        </div>
      </div>
    </section>
  );
}
