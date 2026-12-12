const stats = [
  { value: "[N]", label: "top videos studied" },
  { value: "[N]", label: "winning formats found" },
  { value: "7", label: "days planned, ready to approve" },
];

export function Proof() {
  return (
    <>
      <section
        aria-label="What the preview shows"
        className="flex flex-col gap-6 px-6 pb-4 md:flex-row lg:px-24"
      >
        {stats.map((s) => (
          <div
            key={s.label}
            className="flex min-w-px flex-1 flex-col gap-2 rounded-lg border border-line bg-surface px-8 py-6"
          >
            <p className="font-display text-[40px] leading-[44px] font-medium tracking-[-0.8px] text-fg">
              {s.value}
            </p>
            <p className="text-[16px] leading-6 text-fg-secondary">{s.label}</p>
          </div>
        ))}
      </section>
      <p className="px-6 pb-16 text-[14px] leading-5 text-fg-muted lg:px-24">
        Numbers in [brackets] are placeholders until measured.
      </p>
    </>
  );
}
