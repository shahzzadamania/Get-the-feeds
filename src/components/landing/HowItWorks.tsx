const steps = [
  {
    eyebrow: "01 · AGENTS LISTEN",
    title: "Find what is winning",
    body: "Nora searches Instagram and TikTok videos from places like yours and ranks them by real engagement.",
  },
  {
    eyebrow: "02 · AGENTS STUDY",
    title: "Learn why it works",
    body: "Maher breaks the top videos into hooks, shots and pacing, and shows his confidence.",
  },
  {
    eyebrow: "03 · AGENTS MAKE",
    title: "Write and direct",
    body: "Sara writes the scripts. Maher turns them into a shot list and a first video.",
  },
  {
    eyebrow: "04 · YOU APPROVE",
    title: "You say yes",
    body: "Adam ranks the ideas and explains why. You approve, edit or skip each one.",
    highlight: true,
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-6 px-4 py-8 lg:px-12">
      <div className="theme-light relative flex flex-col gap-12 overflow-clip rounded-xl bg-gradient-to-b from-cream-50 to-cream-200 px-6 py-24 lg:px-12">
        <div
          aria-hidden
          className="pointer-events-none absolute top-[-120px] left-[900px] hidden h-[360px] w-[520px] lg:block"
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
        <div className="relative flex flex-col gap-4">
          <p className="text-[11px] leading-[14px] font-semibold tracking-[1.32px] whitespace-nowrap text-fg-accent uppercase">
            How it works
          </p>
          <h2 className="max-w-[900px] font-display text-[32px] leading-[36px] font-medium tracking-[-0.8px] text-fg lg:text-[40px] lg:leading-[44px]">
            Built from what already works. Approved by you.
          </h2>
          <p className="max-w-[700px] text-[20px] leading-[30px] tracking-[-0.1px] text-fg-secondary">
            Your agents never guess. Every idea points to the real videos behind
            it.
          </p>
        </div>
        <ol className="relative grid list-none gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <li
              key={s.title}
              className={`flex min-w-px flex-col gap-4 rounded-lg border bg-raised p-8 ${s.highlight ? "border-gold-500" : "border-line"}`}
            >
              <p
                className={`text-[11px] leading-[14px] font-semibold tracking-[1.32px] whitespace-nowrap uppercase ${s.highlight ? "text-fg-gold" : "text-fg-muted"}`}
              >
                {s.eyebrow}
              </p>
              <h3 className="font-display text-[28px] leading-8 font-medium tracking-[-0.42px] text-fg">
                {s.title}
              </h3>
              <p className="text-[14px] leading-5 text-fg-secondary">
                {s.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
