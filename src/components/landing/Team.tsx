import {
  AgentAvatar,
  type AgentName,
} from "@landing/components/ui/AgentAvatar";

const agents: { name: AgentName; role: string; line: string }[] = [
  {
    name: "Nora",
    role: "Strategy lead",
    line: "Runs the searches and plans your week.",
  },
  {
    name: "Maher",
    role: "Video analysis and direction",
    line: "Studies top videos and directs the shots.",
  },
  {
    name: "Sara",
    role: "Content and copy",
    line: "Writes hooks, captions and scripts.",
  },
  {
    name: "Adam",
    role: "Performance",
    line: "Ranks ideas by what is likely to perform.",
  },
];

export function Team() {
  return (
    <section
      id="team"
      className="relative flex scroll-mt-6 flex-col gap-12 px-6 pt-8 pb-24 lg:px-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute top-[-140px] left-[760px] hidden h-[360px] w-[640px] lg:block"
      >
        <div className="absolute inset-[-55.56%_-31.25%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/landing/glows/gold-team-top.svg"
            alt=""
            className="block size-full max-w-none"
          />
        </div>
      </div>
      <div className="relative flex flex-col gap-4">
        <p className="text-[11px] leading-[14px] font-semibold tracking-[1.32px] whitespace-nowrap text-fg-accent uppercase">
          Your team
        </p>
        <h2 className="max-w-[900px] font-display text-[32px] leading-[36px] font-medium tracking-[-0.8px] text-fg lg:text-[40px] lg:leading-[44px]">
          Four agents. One week of content.
        </h2>
      </div>
      <ul className="relative grid list-none gap-6 md:grid-cols-2 lg:grid-cols-4">
        {agents.map((a) => (
          <li
            key={a.name}
            className="flex min-w-px flex-col gap-4 rounded-lg border border-line bg-surface p-8"
          >
            <AgentAvatar agent={a.name} />
            <div className="flex flex-col gap-1 font-medium whitespace-nowrap">
              <h3 className="font-display text-[28px] leading-8 tracking-[-0.42px] text-fg">
                {a.name}
              </h3>
              <p className="text-[13px] leading-4 text-fg-gold">{a.role}</p>
            </div>
            <p className="text-[14px] leading-5 text-fg-secondary">{a.line}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
