"use client";
import { useCallback, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { screens, validVariant, type Screen } from "@/lib/config";
import { useRun } from "./run-provider";
import { Header, Banner } from "./ui";
import { DemoControls } from "./demo-controls";
import { Home } from "./home";
import {
  StartFlow,
  RunFlow,
  VideosFlow,
  type FlowProps,
} from "./research-flows";
import { ScriptsFlow, ReviewFlow } from "./production-flows";
import { ApprovalFlow, WeekFlow } from "./approval-flows";
const defaults: Record<Screen, string> = {
  home: "default",
  start: "first-visit",
  run: "starting",
  videos: "success",
  scripts: "hooks-and-captions",
  review: "ready-to-send",
  approve: "default",
  week: "approved",
};
const flows = {
  start: StartFlow,
  run: RunFlow,
  videos: VideosFlow,
  scripts: ScriptsFlow,
  review: ReviewFlow,
  approve: ApprovalFlow,
  week: WeekFlow,
};
export function DemoApp({ screen }: { screen: Screen }) {
  const router = useRouter();
  const params = useSearchParams();
  const { run, ready, storageError } = useRun();
  const forced = validVariant(screen, params.get("state"));
  const [speed, setSpeed] = useState(() => {
    const n = Number(params.get("speed"));
    return [700, 7000, 90000].includes(n) ? n : 90000;
  });
  const demo = params.get("demo") === "1";
  const cap = forced === 'credit-limit-reached' || params.get('cap')==='700';
  const navigate = useCallback(
    (next: Screen) => {
      router.push(
        `${screens[next].path}?speed=${speed}${demo?'&demo=1':''}${cap?'&cap=700':''}`,
      );
    },
    [router, demo, speed, cap],
  );
  const initial =
    forced ??
    (screen === "run"
      ? run.step===7 ? 'all-done' : run.running ? run.step>0 ? 'welcome-back' : 'starting' : 'stopped'
      : screen==='review' ? run.clipDisposition ? 'approved' : cap||run.spent>=700 ? 'credit-limit-reached' : 'ready-to-send'
      : screen==='videos' && run.thinData ? 'thin-data'
      : screen === "start" && run.onboarding.sector!=='Restaurant or café' ? 'other-sector-selected'
      : screen === "start" && run.onboarding.city && run.onboarding.description
        ? "default"
        : defaults[screen]);
  const props: FlowProps = { initial, forced: !!forced, speed, navigate, cap };
  const Flow = screen === "home" ? null : flows[screen];
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <div
        className={`app-shell ${screen === "home" ? "marketing-shell" : ""}`}
      >
        <div id="main-content" tabIndex={-1} />
        {screen !== "home" && (
          <Header spent={cap ? 700 : undefined} />
        )}
        <div aria-live="polite" className="sr-only">
          {ready
            ? `${screens[screen].label}. Replaying a saved run.`
            : "Loading saved run"}
        </div>
        {storageError && (
          <Banner title="Your browser could not save this run">
            <p>
              You can continue, but changes may be lost on refresh. Export your
              week before leaving.
            </p>
          </Banner>
        )}
        {screen === "home" ? (
          <Home startHref={`/start?speed=${speed}${demo?'&demo=1':''}`} />
        ) : !ready ? (
          <main className="app-content">
            <p>Loading your saved run…</p>
          </main>
        ) : Flow ? (
          <Flow key={`${screen}-${forced ?? "normal"}-${params.get('reset')??''}`} {...props} />
        ) : null}
      </div>
      <DemoControls screen={screen} speed={speed} setSpeed={setSpeed} />
    </>
  );
}
