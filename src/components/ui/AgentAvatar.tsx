import Image from "next/image";

/**
 * Agent avatar (Figma component 13501:2462): a cream circle with the head breaking out of the top.
 * Use 40 to 120 px. Leave about 30% of the size clear above it so the hair is not clipped by a parent.
 * Geometry below is taken from the Figma design context for frame 13651:7734.
 */
export type AgentName = "Nora" | "Maher" | "Sara" | "Adam";

const portrait: Record<AgentName, string> = {
  Nora: "/landing/portrait-nora.png",
  Maher: "/landing/portrait-maher.png",
  Sara: "/landing/portrait-sara.png",
  Adam: "/landing/portrait-adam.png",
};

const headClip: Record<AgentName, string> = {
  Nora: "inset-[-60.71%_-1.79%_0_-5.36%] rounded-bl-[30px] rounded-br-[30px]",
  Maher: "inset-[-69.64%_-3.57%_0_-3.57%] rounded-bl-[30px] rounded-br-[30px]",
  Sara: "inset-[-53.57%_0_0_0] rounded-bl-[30px] rounded-br-[30px]",
  Adam: "inset-[-53.57%_0_0_0] rounded-bl-lg rounded-br-lg",
};

export function AgentAvatar({
  agent,
  className = "",
}: {
  agent: AgentName;
  className?: string;
}) {
  return (
    <div className={`relative size-[56px] shrink-0 ${className}`} aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/landing/avatar-circle.svg"
        alt=""
        width={56}
        height={56}
        className="absolute block inset-0 max-w-none size-full"
      />
      <div className={`absolute overflow-clip ${headClip[agent]}`}>
        <div className="absolute inset-[-6.4%_-67.86%_-168.6%_-67.86%] overflow-clip">
          <Image
            src={portrait[agent]}
            alt=""
            fill
            sizes="140px"
            className="max-w-none object-cover pointer-events-none"
          />
        </div>
      </div>
    </div>
  );
}
