"use client";
import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useRef,
  type ReactNode,
  type ButtonHTMLAttributes,
} from "react";
import { agents } from "@/lib/config";
import { hasExamples } from "@/lib/fixtures";
import { useRun } from "./run-provider";

export function Button({
  children,
  tone = "primary",
  loading = false,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: "primary" | "secondary" | "ghost" | "accent";
  loading?: boolean;
}) {
  return (
    <button
      {...props}
      className={`button ${tone} ${props.className ?? ""}`}
      disabled={props.disabled || loading}
      aria-busy={loading || undefined}
    >
      {loading && <span className="spinner" aria-hidden="true" />}
      {children}
    </button>
  );
}
export function Chip({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "gold" | "accent" | "negative";
}) {
  return <span className={`chip ${tone}`}>{children}</span>;
}
export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Natashh home">
      <Image
        src="/design/eff34f5f8e149040.svg"
        width={30}
        height={24}
        alt=""
        unoptimized
      />
      <span aria-hidden="true">atashh</span>
    </Link>
  );
}
export function Header({
  home = false,
  spent,
}: {
  home?: boolean;
  spent?: number;
}) {
  const { run } = useRun();
  return (
    <header className="header">
      <Logo />
      {home ? (
        <>
          <nav aria-label="Home sections">
            <a href="#how-it-works">How it works</a>
            <a href="#your-team">Your team</a>
            <a href="#you-approve">You approve</a>
          </nav>
          <Link href="/start" className="button primary">
            Try the preview <span aria-hidden="true">→</span>
          </Link>
        </>
      ) : (
        <div className="chips">
          <CreditMeter spent={spent ?? run.spent} />
          {spent !== undefined && <Chip>Demo · simulated cap</Chip>}
          {hasExamples && <Chip>Example text and frame</Chip>}
          <Chip tone="gold">Replaying a saved run</Chip>
        </div>
      )}
    </header>
  );
}
export function CreditMeter({ spent }: { spent: number }) {
  return (
    <Chip tone={spent >= 700 ? "gold" : "neutral"}>
      Higgsfield credits {spent} / 700
    </Chip>
  );
}
export function Title({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="title-block">
      {eyebrow && <p className="overline">{eyebrow}</p>}
      <h1>{title}</h1>
      {children && <div className="subtitle">{children}</div>}
    </div>
  );
}
export function Panel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <section className={`panel ${className}`}>{children}</section>;
}
export function Banner({
  title,
  children,
  error = false,
}: {
  title: string;
  children?: ReactNode;
  error?: boolean;
}) {
  return (
    <div
      className={`banner ${error ? "error" : ""}`}
      role={error ? "alert" : "status"}
    >
      <strong>{title}</strong>
      {children && <div>{children}</div>}
    </div>
  );
}
export function AgentState({
  agent = "nora",
  state = "idle",
  bubble,
}: {
  agent?: string;
  state?: string;
  bubble?: string;
}) {
  return (
    <aside
      className="agent-state"
      aria-label={`${agent} · ${state.replaceAll("-", " ")}`}
    >
      {bubble && <div className="thought">{bubble}</div>}
      <Image
        src={`/agents/${agent}-${state}.webp`}
        width={320}
        height={573}
        alt=""
        className="mascot"
      />
    </aside>
  );
}
const portraits: Record<string, string> = {
  nora: "01bbf7de06a36a03.png",
  maher: "ffb51aa1c341556d.png",
  sara: "66ddf4bc5a80f691.png",
  adam: "94539efeb8721bb7.png",
};
export function Avatar({ agent = "nora" }: { agent?: string }) {
  return (
    <span className="avatar">
      <Image
        src={`/design/${portraits[agent] ?? portraits.nora}`}
        alt=""
        fill
        sizes="56px"
      />
    </span>
  );
}
export function AgentList({ statuses }: { statuses?: string[] }) {
  return (
    <Panel>
      <h2>Your four agents</h2>
      <div className="agent-list">
        {agents.map((a, i) => (
          <div className="agent-row" key={a.id}>
            <Avatar agent={a.id} />
            <div>
              <span>{a.name}</span>
              <p>{a.role}</p>
            </div>
            {statuses && (
              <Chip tone={statuses[i] === "Working" ? "accent" : "neutral"}>
                {statuses[i]}
              </Chip>
            )}
          </div>
        ))}
      </div>
    </Panel>
  );
}
export function Skeleton({ lines = 3 }: { lines?: number }) {
  return (
    <div className="skeleton" aria-label="Replaying saved work">
      {Array.from({ length: lines }, (_, i) => (
        <div key={i} />
      ))}
    </div>
  );
}
export function Dialog({
  title,
  children,
  onClose,
  drawer = false,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
  drawer?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current;
    const previous = document.activeElement as HTMLElement | null;
    el?.showModal();
    return () => {
      el?.close();
      previous?.focus();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className={drawer ? "drawer" : "modal"}
      aria-labelledby="dialog-title"
      onKeyDown={(e) => {
        if (e.key !== "Tab") return;
        const focusable = Array.from(
          ref.current?.querySelectorAll<HTMLElement>(
            'button:not([disabled]),a[href],input:not([disabled]),textarea:not([disabled]),select:not([disabled]),[tabindex="0"]',
          ) ?? [],
        ).filter((el) => el.getClientRects().length > 0);
        const first = focusable[0],
          last = focusable.at(-1);
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="dialog-top">
        <h2 id="dialog-title">{title}</h2>
        <Button tone="ghost" onClick={onClose} aria-label={`Close ${title}`}>
          ×
        </Button>
      </div>
      {children}
    </dialog>
  );
}
