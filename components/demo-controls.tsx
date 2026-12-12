"use client";
import { useEffect, useState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { replayNavigate } from "@/lib/navigation";
import { screens, type Screen } from "@/lib/config";
import { initialRun } from "@/lib/demo-state";
import { useRun } from "./run-provider";
import { Button } from "./ui";
export function DemoControls({
  screen,
  activeState,
  speed,
  setSpeed,
}: {
  screen: Screen;
  activeState: string;
  speed: number;
  setSpeed: (n: number) => void;
}) {
  const params = useSearchParams();
  const { setRun } = useRun();
  const [shown, setShown] = useState(params.get("demo") === "1");
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = document.documentElement;
    if (!shown || !ref.current) {
      root.style.removeProperty("--demo-height");
      return;
    }
    const reserve = () =>
      root.style.setProperty(
        "--demo-height",
        `${(ref.current?.getBoundingClientRect().height ?? 0) + 32}px`,
      );
    const observer = new ResizeObserver(reserve);
    observer.observe(ref.current);
    reserve();
    return () => {
      observer.disconnect();
      root.style.removeProperty("--demo-height");
    };
  }, [shown]);
  useEffect(() => {
    const toggle = () => {
      const next = !shown;
      setShown(next);
      const query = new URLSearchParams(window.location.search);
      if (next) query.set("demo", "1");
      else query.delete("demo");
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}?${query}`,
      );
    };
    const key = (e: KeyboardEvent) => {
      if (
        e.key.toLowerCase() === "d" &&
        !e.metaKey &&
        !e.ctrlKey &&
        !(
          e.target instanceof HTMLElement &&
          e.target.closest("input,textarea,select,[contenteditable]")
        )
      ) {
        toggle();
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [shown]);
  if (!shown) return null;
  const navigate = (s: Screen, state: string) =>
    replayNavigate(`${screens[s].path}?demo=1&state=${state}&speed=${speed}`);
  return (
    <aside ref={ref} className="demo-controls" aria-label="Demo controls">
      <strong>Demo controls</strong>
      <label>
        Flow
        <select
          value={screen}
          onChange={(e) => {
            const s = e.target.value as Screen;
            navigate(s, screens[s].states[0]);
          }}
        >
          {Object.entries(screens).map(([key, s]) => (
            <option key={key} value={key}>
              {s.label}
            </option>
          ))}
        </select>
      </label>
      <label>
        State
        <select
          value={params.get("state") ?? activeState}
          onChange={(e) => navigate(screen, e.target.value)}
        >
          {screens[screen].states.map((s) => (
            <option key={s} value={s}>
              {s.replaceAll("-", " ")}
            </option>
          ))}
        </select>
      </label>
      <label>
        Replay speed
        <select
          value={speed}
          onChange={(e) => {
            setSpeed(Number(e.target.value));
            const query = new URLSearchParams(window.location.search);
            query.set("speed", e.target.value);
            window.history.replaceState(
              null,
              "",
              `${window.location.pathname}?${query}`,
            );
          }}
        >
          <option value={90000}>Presentation · 90s</option>
          <option value={7000}>Fast · 7s</option>
          <option value={700}>Instant · 0.7s</option>
        </select>
      </label>
      <Button
        tone="secondary"
        onClick={() => {
          setRun(initialRun());
          replayNavigate(
            `/start?demo=1&state=first-visit&speed=${speed}&reset=${Date.now()}`,
          );
        }}
      >
        Reset saved run
      </Button>
      <Button tone="ghost" onClick={() => setShown(false)}>
        Hide · D
      </Button>
    </aside>
  );
}
