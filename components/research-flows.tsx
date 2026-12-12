"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import type { Screen } from "@/lib/config";
import { steps } from "@/lib/config";
import {
  fixtures,
  metricText,
  videos,
  type Onboarding,
  type Video,
} from "@/lib/fixtures";
import { initialRun, validateOnboarding } from "@/lib/demo-state";
import { replayStepStatus, stepAgents } from "@/lib/replay";
import { useRun } from "./run-provider";
import {
  AgentList,
  AgentState,
  Avatar,
  Banner,
  Button,
  Chip,
  Dialog,
  Panel,
  Skeleton,
  Title,
} from "./ui";
export type FlowProps = {
  initial: string;
  forced: boolean;
  speed: number;
  cap?: boolean;
  navigate: (screen: Screen) => void;
  onVariant?: (variant: string) => void;
};

const bubbles: Record<string, string> = {
  "first-visit":
    "Hi! Tell me about your place. I have a great memory and a lot of notebooks.",
  default:
    "That looks great. Press start whenever you are ready. I will be right here.",
  error:
    "I need a city and a channel. I am good, but I cannot scout the whole planet.",
  "all-fields-need-attention":
    "Three small blanks, zero big problems. You have got this.",
  "other-sector-selected":
    "Clinics are on my list. For this preview it is cafés only. Deep breath.",
  submitting: "Sharpening my pencils and starting the search.",
  "could-not-start":
    "Well, that was not in the plan. Your answers are safe. Try again?",
  starting: "We are off! Thumbs up from me.",
};
export function StartFlow({ initial, forced, navigate }: FlowProps) {
  const { run, setRun } = useRun();
  const [variant, setVariant] = useState(initial);
  const [form, setForm] = useState<Onboarding>(() =>
    !forced ||
    (initial === "could-not-start" &&
      (run.onboarding.city ||
        run.onboarding.description ||
        run.onboarding.channels.length))
      ? run.onboarding
      : initial === "first-visit" || initial === "all-fields-need-attention"
        ? {
            sector: "Restaurant or café",
            city: "",
            description: "",
            channels: [],
          }
        : initial === "error"
          ? { ...fixtures.onboarding.output, city: "", channels: [] }
          : initial === "other-sector-selected"
            ? { ...fixtures.onboarding.output, sector: "Clinic or salon" }
            : fixtures.onboarding.output,
  );
  const [errors, setErrors] = useState(() =>
    ["error", "all-fields-need-attention"].includes(initial)
      ? validateOnboarding(
          initial === "error"
            ? { ...fixtures.onboarding.output, city: "", channels: [] }
            : { sector: "", city: "", description: "", channels: [] },
        )
      : { city: "", description: "", channels: "" },
  );
  const change = (update: Partial<Onboarding>) => {
    const next = { ...form, ...update };
    setForm(next);
    setRun((s) => ({ ...s, onboarding: next }));
    const validation = validateOnboarding(next);
    const remaining = {
      city: errors.city ? validation.city : "",
      description: errors.description ? validation.description : "",
      channels: errors.channels ? validation.channels : "",
    };
    setErrors(remaining);
    if (!Object.values(remaining).some(Boolean))
      setVariant(
        next.sector === "Restaurant or café"
          ? "default"
          : "other-sector-selected",
      );
    if (update.sector)
      setVariant(
        update.sector === "Restaurant or café"
          ? "default"
          : "other-sector-selected",
      );
  };
  const submit = () => {
    const found = validateOnboarding(form);
    setErrors(found);
    if (Object.values(found).some(Boolean)) {
      setVariant(
        !form.description.trim() ? "all-fields-need-attention" : "error",
      );
      return;
    }
    // A new brief starts a new replay, not the previous business's approvals.
    setRun((s) => ({
      ...initialRun(),
      spent: s.spent,
      onboarding: form,
      running: true,
    }));
    setVariant("submitting");
  };
  useEffect(() => {
    if (variant === "submitting") {
      const t = setTimeout(() => setVariant("starting"), 600);
      return () => clearTimeout(t);
    }
    if (variant === "starting") {
      const t = setTimeout(() => navigate("run"), 1100);
      return () => clearTimeout(t);
    }
  }, [variant, navigate]);
  const unsupported = form.sector !== "Restaurant or café";
  const busy = ["submitting", "starting"].includes(variant);
  return (
    <main className="app-content start-layout">
      <div>
        <Title
          title={
            variant === "starting"
              ? "Your agents are starting"
              : "Tell us about your place"
          }
        >
          <p>
            {variant === "starting"
              ? "Here is what they know so far. This takes a few seconds."
              : "Your agents use this to find what is working for places like yours."}
          </p>
        </Title>
        {variant === "could-not-start" && (
          <Banner title="We could not start your agents" error>
            <p>
              Nothing was lost. Your answers are saved. Try again in a moment.
            </p>
            <Button onClick={submit}>Try again</Button>
          </Banner>
        )}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
          noValidate
        >
          <Panel>
            {variant === "starting" ? (
              <div className="onboarding-summary">
                <p className="overline">Place</p>
                <p>{form.sector}</p>
                <p className="overline">City</p>
                <p>{form.city}</p>
                <p className="overline">About</p>
                <p>{form.description}</p>
                <p className="overline">Channels</p>
                <div className="chips">
                  {form.channels.map((c) => (
                    <Chip key={c} tone="accent">
                      {c}
                    </Chip>
                  ))}
                </div>
              </div>
            ) : (
              <fieldset disabled={busy}>
                <legend>What kind of place is it?</legend>
                <div className="select-chips">
                  {[
                    "Restaurant or café",
                    "Clinic or salon",
                    "Gym or wellness",
                    "Car garage",
                  ].map((sector) => (
                    <button
                      type="button"
                      key={sector}
                      aria-pressed={form.sector === sector}
                      className={`choice ${form.sector === sector ? "selected" : ""}`}
                      onClick={() => change({ sector })}
                    >
                      {sector}
                    </button>
                  ))}
                </div>
                <p className="helper">
                  {unsupported
                    ? "This preview covers restaurants and cafés only. Choose Restaurant or café to start."
                    : "This preview covers restaurants and cafés only."}
                </p>
                <div className="field">
                  <label htmlFor="city">City</label>
                  <input
                    id="city"
                    autoComplete="address-level2"
                    value={form.city}
                    onChange={(e) => change({ city: e.target.value })}
                    aria-invalid={!!errors.city}
                    aria-describedby={errors.city ? "city-error" : undefined}
                  />
                  {errors.city && (
                    <p id="city-error" className="field-error">
                      {errors.city}
                    </p>
                  )}
                </div>
                <div className="field">
                  <label htmlFor="description">
                    Describe your place in one sentence
                  </label>
                  <input
                    id="description"
                    value={form.description}
                    onChange={(e) => change({ description: e.target.value })}
                    aria-invalid={!!errors.description}
                    aria-describedby={
                      errors.description
                        ? "description-error"
                        : "description-help"
                    }
                  />
                  {!errors.description && (
                    <p id="description-help" className="helper">
                      For example: Family-run Lebanese café known for breakfast.
                    </p>
                  )}
                  {errors.description && (
                    <p id="description-error" className="field-error">
                      {errors.description}
                    </p>
                  )}
                </div>
                <fieldset
                  aria-describedby={
                    errors.channels ? "channels-error" : "channels-help"
                  }
                >
                  <legend>Where do you post?</legend>
                  <div className="select-chips">
                    {["Instagram", "TikTok"].map((channel) => (
                      <button
                        type="button"
                        key={channel}
                        aria-pressed={form.channels.includes(channel)}
                        className={`choice ${form.channels.includes(channel) ? "selected" : ""}`}
                        onClick={() =>
                          change({
                            channels: form.channels.includes(channel)
                              ? form.channels.filter((c) => c !== channel)
                              : [...form.channels, channel],
                          })
                        }
                      >
                        {channel}
                      </button>
                    ))}
                    <span className="choice unavailable" aria-disabled="true">
                      YouTube Shorts
                    </span>
                  </div>
                  {!errors.channels && (
                    <p className="helper" id="channels-help">
                      We study Instagram and TikTok videos.
                    </p>
                  )}
                  {errors.channels && (
                    <p className="field-error" id="channels-error">
                      {errors.channels}
                    </p>
                  )}
                </fieldset>
              </fieldset>
            )}
          </Panel>
          <div className="form-footer">
            <Button type="submit" disabled={unsupported} loading={busy}>
              {variant === "starting"
                ? "Starting your agents"
                : variant === "submitting"
                  ? "Starting your agents"
                  : "Start my agents"}{" "}
              {!busy && <span aria-hidden="true">→</span>}
            </Button>
            <p className="helper">Nothing is posted without your approval.</p>
          </div>
        </form>
      </div>
      <AgentList
        statuses={
          variant === "starting"
            ? [
                "Getting ready",
                "Getting ready",
                "Getting ready",
                "Getting ready",
              ]
            : undefined
        }
      />
      <AgentState
        state={
          variant === "starting"
            ? "done"
            : busy
              ? "working"
              : unsupported
                ? "paused"
                : variant === "could-not-start" ||
                    Object.values(errors).some(Boolean)
                  ? "blocked"
                  : variant === "first-visit"
                    ? "idle"
                    : "needs-ok"
        }
        bubble={
          unsupported
            ? bubbles["other-sector-selected"]
            : (bubbles[variant] ?? bubbles.default)
        }
      />
    </main>
  );
}

const runCopy: Record<string, [string, string]> = {
  starting: [
    "Your agents are starting",
    "Nora is searching first. Your other agents join in as soon as she has results.",
  ],
  stopped: [
    "You stopped your agents",
    "Your finished steps are kept. Resume where you left off, or start again with new answers.",
  ],
  "welcome-back": [
    "Welcome back",
    "Your saved progress is here. The replay resumes where you left off; no agents run while this tab is closed.",
  ],
  "all-done": [
    "Your week is ready",
    "Your agents found what is working and drafted your plan. Next, see the videos behind it.",
  ],
};
export function RunFlow({
  initial,
  forced,
  navigate,
  speed,
  cap = false,
}: FlowProps) {
  const { run, setRun } = useRun();
  const [variant, setVariant] = useState(initial);
  const [step, setStep] = useState(
    forced
      ? ({
          starting: 0,
          "all-done": 7,
          "welcome-back": 5,
          "few-videos-found": 1,
          "agent-failed": 5,
          "credit-limit-reached": 6,
        }[initial] ?? 3)
      : run.step,
  );
  const [expanded, setExpanded] = useState(initial === "step-open" ? 3 : -1);
  // Presenter previews must never restart or overwrite a previously saved run.
  const [playing, setPlaying] = useState(!forced && run.running);
  const limited = cap || run.spent >= 700;
  const skipped = run.clipSkipped || limited;
  const [notice, setNotice] = useState("");
  const statuses = steps.map((_, i) =>
    replayStepStatus(i, step, variant, skipped, run.savedResults),
  );
  const [stopOpen, setStopOpen] = useState(initial === "stop-confirm");
  useEffect(() => {
    if (!playing || step >= 7) return;
    const t = setTimeout(() => {
      const next = step + 1;
      setStep(next);
      setRun((s) => ({
        ...s,
        step: next,
        running: next < 7,
        savedResults: s.savedResults || initial === "oriane-unreachable",
        clipSkipped: s.clipSkipped || limited,
      }));
      setVariant(next === 7 ? "all-done" : "working");
    }, speed / 7);
    return () => clearTimeout(t);
  }, [playing, step, speed, setRun, initial, limited]);
  const resume = () => {
    setVariant("working");
    setPlaying(true);
    setRun((s) => ({ ...s, step, running: true }));
  };
  const [title, subtitle] = runCopy[variant] ?? [
    "Your agents are on it",
    "Nora, Maher, Sara and Adam are working through your week. Nothing goes live without your approval.",
  ];
  const activeAgent = stepAgents[step];
  return (
    <main className="app-content">
      <div className="run-grid">
        <div>
          <Title eyebrow="YOUR AGENTS AT WORK" title={title}>
            <p>{subtitle}</p>
          </Title>
          {notice && <Banner title={notice} />}
          <div className="chips context-chips">
            <Chip>{run.onboarding.sector}</Chip>
            <Chip>
              {run.searchScope === "wider"
                ? "UAE cafés · wider example scope"
                : run.onboarding.city || "Dubai"}
            </Chip>
            <Chip>
              {run.onboarding.channels.join(" and ") || "Instagram and TikTok"}
            </Chip>
          </div>
          {variant === "few-videos-found" && (
            <Banner title="One quick decision">
              <p>
                Nora found fewer videos than usual. Only [N] videos matched.
                Your agents can still write your plan, but with fewer examples.
                Maher will mark his confidence as low.
              </p>
              <div className="actions">
                <Button
                  onClick={() => {
                    setRun((s) => ({
                      ...s,
                      thinData: true,
                      step,
                      running: true,
                    }));
                    setVariant("working");
                    setPlaying(true);
                  }}
                >
                  Continue with [N] videos
                </Button>
                <Button
                  tone="secondary"
                  onClick={() => {
                    setRun((s) => ({
                      ...s,
                      thinData: false,
                      searchScope: "wider",
                      step: 0,
                      running: true,
                    }));
                    setStep(0);
                    setPlaying(true);
                    setVariant("starting");
                    setNotice(
                      "Replaying a wider UAE café scope over 180 days. These are example saved results, not a new Oriane search.",
                    );
                  }}
                >
                  Broaden the search
                </Button>
              </div>
            </Banner>
          )}
          {variant === "oriane-unreachable" && (
            <Banner title="We could not reach Oriane">
              <p>
                Saved results from a past run are available. Continue with them
                to resume the replay, or try the saved search again.
              </p>
              <div className="actions">
                <Button
                  onClick={() => {
                    setRun((s) => ({
                      ...s,
                      step,
                      running: true,
                      savedResults: true,
                    }));
                    setVariant("working");
                    setPlaying(true);
                  }}
                >
                  Use saved results
                </Button>
                <Button
                  tone="secondary"
                  onClick={() => {
                    setNotice(
                      "Replaying the saved search only. Completed work is kept; no live Oriane request is made.",
                    );
                    resume();
                  }}
                >
                  Try Oriane again
                </Button>
              </div>
            </Banner>
          )}
          {variant === "agent-failed" && (
            <Banner title="One step needs you" error>
              <p>
                Maher could not make the test clip. Kling did not return a clip.
                Your shot list is safe.
              </p>
              <div className="actions">
                <Button
                  onClick={() => {
                    setRun((s) => ({
                      ...s,
                      step: 5,
                      running: true,
                      clipSkipped: false,
                    }));
                    setStep(5);
                    setVariant("working");
                    setPlaying(true);
                    setNotice(
                      "Replaying the saved clip attempt. No new credits are charged.",
                    );
                  }}
                >
                  Try again
                </Button>
                <Button
                  tone="secondary"
                  onClick={() => {
                    setRun((s) => ({
                      ...s,
                      step: 6,
                      running: true,
                      clipSkipped: true,
                    }));
                    setStep(6);
                    setVariant("working");
                    setPlaying(true);
                  }}
                >
                  Continue without the clip
                </Button>
              </div>
            </Banner>
          )}
          {limited && (
            <Banner title="You have used all 700 Higgsfield credits">
              <p>
                Maher will finish the shot list and prompts, but he cannot make
                a new clip. Your agents carry on.
              </p>
              <Button onClick={resume}>Continue with shot list</Button>
              <Button tone="secondary" onClick={() => navigate("scripts")}>
                Fix in edit
              </Button>
            </Banner>
          )}
          <Panel className="progress-panel">
            <div className="spread">
              <span aria-live="polite">
                {step === 7
                  ? "All 7 steps done"
                  : variant === "stopped"
                    ? `Stopped at step ${step + 1} of 7`
                    : `Step ${step + 1} of 7${variant === "few-videos-found" ? " · paused" : variant === "agent-failed" ? " · needs you" : ""}`}
              </span>
              <span className="muted small">
                {step === 7
                  ? "Ready now"
                  : variant === "stopped"
                    ? "Nothing is running"
                    : ["few-videos-found", "agent-failed"].includes(variant)
                      ? "Waiting for you"
                      : `About ${Math.max(1, Math.ceil(((7 - step) * speed) / 7000))} seconds left · saved replay`}
              </span>
              {variant !== "stopped" && step < 7 && (
                <Button
                  tone="secondary"
                  onClick={() => {
                    setPlaying(false);
                    setStopOpen(true);
                  }}
                >
                  Stop run
                </Button>
              )}
            </div>
            <progress
              value={step === 7 ? 7 : step + 0.5}
              max={7}
              aria-label="Agent steps complete"
            />
          </Panel>
          <ol className="step-list">
            {steps.map((label, i) => (
              <li
                key={label}
                className={`${i === step ? "active" : ""} ${statuses[i] === "Waiting" ? "waiting" : ""}`}
              >
                <button
                  className="step-button"
                  onClick={() => setExpanded(expanded === i ? -1 : i)}
                  aria-expanded={expanded === i}
                >
                  <Avatar
                    agent={
                      i < 2
                        ? "nora"
                        : i === 4
                          ? "sara"
                          : i === 6
                            ? "adam"
                            : "maher"
                    }
                  />
                  <span>
                    {label}
                    <small>
                      {i === 0 && statuses[i] === "Saved results"
                        ? "Oriane did not respond · using saved results"
                        : i === 3
                          ? "What the top videos have in common"
                          : i === 5
                            ? skipped
                              ? "No saved clip · continue with the shot list"
                              : "Shot list ready · example clip attempt"
                            : "Built on the winning formats"}
                    </small>
                  </span>
                  <Chip
                    tone={
                      statuses[i] === "Failed"
                        ? "negative"
                        : statuses[i] === "Needs your OK"
                          ? "gold"
                          : i === step && variant !== "stopped"
                            ? "accent"
                            : "neutral"
                    }
                  >
                    {statuses[i]}
                  </Chip>
                </button>
                {expanded === i && (
                  <div className="step-detail">
                    <p>
                      {i === 3
                        ? "Maher compares hooks, shot length and on-screen text across the winning videos, then notes what they share. He marks how sure he is about each pattern."
                        : fixtures.report.output.framing}
                    </p>
                    <div className="chips">
                      <Chip>Reason</Chip>
                      <Chip>Tool · Oriane frames</Chip>
                      <Chip>Sources · [N] videos</Chip>
                    </div>
                    <Button tone="ghost" onClick={() => navigate("videos")}>
                      Open the winning videos →
                    </Button>
                  </div>
                )}
              </li>
            ))}
          </ol>
          {variant === "stopped" && (
            <div className="actions">
              <Button onClick={resume}>Resume</Button>
              <Button
                tone="secondary"
                onClick={() => {
                  setRun((s) => ({ ...initialRun(), spent: s.spent }));
                  navigate("start");
                }}
              >
                Start over
              </Button>
            </div>
          )}
          {step === 7 ? (
            <Button onClick={() => navigate("videos")}>
              See what is winning →
            </Button>
          ) : (
            variant !== "stopped" && (
              <Button
                tone="ghost"
                onClick={() => {
                  setStep(7);
                  setPlaying(false);
                  setRun((s) => ({
                    ...s,
                    step: 7,
                    running: false,
                    clipSkipped: skipped,
                    savedResults:
                      s.savedResults || initial === "oriane-unreachable",
                  }));
                  setVariant("all-done");
                }}
              >
                Fast-forward saved replay →
              </Button>
            )
          )}
        </div>
        <div className="sidebar">
          <AgentList
            statuses={["nora", "maher", "sara", "adam"].map((agent) =>
              limited && agent === "maher"
                ? "Paused"
                : agent === activeAgent
                  ? variant === "stopped"
                    ? "Stopped"
                    : variant === "few-videos-found" ||
                        variant === "agent-failed"
                      ? "Needs your OK"
                      : "Working"
                  : stepAgents.slice(0, step).includes(agent)
                    ? "Done"
                    : "Waiting",
            )}
          />
          <Panel>
            <h2>What Nora searched</h2>
            {step === 0 ? (
              <p>Queries appear here as Nora runs them.</p>
            ) : (
              <>
                <div className="chips">
                  {fixtures.queries.output.queries.map((q) => (
                    <Chip key={q.text}>{q.text}</Chip>
                  ))}
                  {run.searchScope === "wider" && (
                    <Chip>UAE cafés · last 180 days · example scope</Chip>
                  )}
                </div>
                <p className="helper">Found [N] videos · kept [N] winners</p>
              </>
            )}
          </Panel>
        </div>
      </div>
      {!stopOpen && (
        <AgentState
          agent={
            variant === "agent-failed" || expanded === 3 ? "maher" : "nora"
          }
          state={
            variant === "stopped"
              ? "paused"
              : step === 7
                ? "done"
                : variant === "agent-failed" || variant === "oriane-unreachable"
                  ? "blocked"
                  : variant === "few-videos-found"
                    ? "needs-ok"
                    : "working"
          }
        />
      )}
      {stopOpen && (
        <Dialog
          title="Stop your agents?"
          onClose={() => {
            setStopOpen(false);
            setPlaying(true);
          }}
        >
          <p>
            Your agents will stop after the step they are on. Everything they
            have finished is kept.
          </p>
          <div className="actions">
            <Button
              onClick={() => {
                setStopOpen(false);
                setPlaying(true);
              }}
            >
              Keep going
            </Button>
            <Button
              tone="secondary"
              onClick={() => {
                setStopOpen(false);
                setPlaying(false);
                setVariant("stopped");
                setRun((s) => ({ ...s, step, running: false }));
                navigate("run");
              }}
            >
              Stop run
            </Button>
          </div>
        </Dialog>
      )}
    </main>
  );
}

export function VideosFlow({ initial, forced, navigate }: FlowProps) {
  const { run, setRun } = useRun();
  const [variant, setVariant] = useState(initial);
  const [source, setSource] = useState<(Video & { formatId: string }) | null>(
    initial === "source-video-open"
      ? { ...videos[0], formatId: fixtures.formats.output.formats[0].id }
      : null,
  );
  const [channel, setChannel] = useState("All");
  useEffect(() => {
    if (variant !== "loading" || (forced && initial === "loading")) return;
    const t = setTimeout(() => setVariant("success"), 900);
    return () => clearTimeout(t);
  }, [variant, forced, initial]);
  const recover = () => navigate("videos");
  const broaden = () => {
    setRun((s) => ({ ...s, searchScope: "wider", thinData: false }));
    navigate("videos");
    setVariant("loading");
  };
  const scope =
    run.searchScope === "wider"
      ? "UAE cafés"
      : `${run.onboarding.city || "Dubai"} cafés`;
  const unavailable = ["loading", "no-results", "could-not-load"].includes(
    variant,
  );
  return (
    <main className="app-content">
      <Title eyebrow="WHAT IS WINNING" title={`What is winning in ${scope}`}>
        <p>
          {unavailable
            ? variant === "loading"
              ? "Grouping the saved examples. Results are not ready yet."
              : variant === "no-results"
                ? "No videos matched this scope. Broaden it or change your answers."
                : "The saved video board could not load. Your other work is safe."
            : "Maher studied [N] videos and grouped the winners into 4 formats. Open any video to see why he picked it."}
        </p>
      </Title>
      <div className="chips context-chips">
        <Chip>{scope}</Chip>
        {["All", "Instagram", "TikTok"].map((c) => (
          <button
            key={c}
            className={`choice ${channel === c ? "selected" : ""}`}
            aria-pressed={channel === c}
            onClick={() => setChannel(c)}
          >
            {c}
          </button>
        ))}
        <Chip>Last {run.searchScope === "wider" ? 180 : 90} days</Chip>
        <span className="muted small">
          Sorted by views against account size
        </span>
        <Chip>Sample thumbnails</Chip>
      </div>
      {run.searchScope === "wider" && (
        <Banner title="Wider example scope">
          <p>
            UAE cafés over 180 days. Showing saved example results, not a new
            live search.
          </p>
        </Banner>
      )}
      {variant === "thin-data" && (
        <Banner title="One format has little data">
          <p>
            Café walk-through is based on [N] videos. Maher marks it low
            confidence, so treat it as a guess.
          </p>
        </Banner>
      )}
      {variant === "loading" ? (
        <>
          <h2>Grouping the winners</h2>
          {[1, 2, 3].map((n) => (
            <Panel key={n} className="format-row loading-format">
              <Skeleton lines={5} />
              <div className="video-grid">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div className="thumbnail skeleton" key={i} />
                ))}
              </div>
            </Panel>
          ))}
        </>
      ) : ["no-results", "could-not-load"].includes(variant) ? (
        <Panel className="empty">
          <h2>
            {variant === "no-results"
              ? "No videos matched this search"
              : "We could not load the videos"}
          </h2>
          <p>
            {variant === "no-results"
              ? "Oriane found nothing for Dubai cafés on Instagram and TikTok in the last 90 days. Try another channel or a wider area."
              : "Oriane did not respond. Use the saved results from a past run, or try again. Your agents’ work is safe."}
          </p>
          <div className="actions">
            <Button onClick={variant === "no-results" ? broaden : recover}>
              {variant === "no-results"
                ? "Broaden the search"
                : "Use saved results"}
            </Button>
            <Button
              tone="secondary"
              onClick={() =>
                variant === "no-results" ? navigate("start") : recover()
              }
            >
              {variant === "no-results" ? "Change my answers" : "Try again"}
            </Button>
          </div>
        </Panel>
      ) : (
        <div className="format-list">
          {fixtures.formats.output.formats.map((format, i) => {
            const items = format.videoIds
              .map((id) => videos.find((v) => v.id === id))
              .filter((v): v is Video => !!v)
              .filter((v) => channel === "All" || v.platform === channel);
            const shown =
              variant === "thin-data" && i === 3 ? items.slice(0, 2) : items;
            return (
              <Panel key={format.id} className="format-row">
                <div className="format-info">
                  <p className="overline muted">FORMAT {i + 1} · [N] VIDEOS</p>
                  <h2>{format.name}</h2>
                  <p className="overline">WHY THIS WORKS</p>
                  <p>{format.why}</p>
                  <div className="chips">
                    <Chip
                      tone={
                        !run.thinData && format.confidence === "High"
                          ? "gold"
                          : "neutral"
                      }
                    >
                      {run.thinData ? "Low" : format.confidence} confidence
                      {i === 3 && variant === "thin-data"
                        ? " · only [N] videos"
                        : ""}
                    </Chip>
                    <Chip>
                      {metricText(format.metricX, fixtures.formats.status)}×
                      views vs followers
                    </Chip>
                  </div>
                </div>
                <div className="video-grid">
                  {shown.map((v, index) => (
                    <button
                      className="video-card"
                      key={`${v.id}-${index}`}
                      onClick={() => setSource({ ...v, formatId: format.id })}
                      aria-label={`${metricText(v.length_s, fixtures.queries.status)}s ${metricText(v.views, fixtures.queries.status)}K views ${fixtures.queries.status === "final" ? v.handle : "@[handle]"} [N]× account size · Open ${format.name} source ${index + 1}`}
                    >
                      <span className="thumbnail">
                        <Image
                          src={v.thumbnail ?? "/design/f62de3013c227fd0.png"}
                          alt="Example food thumbnail, not an Oriane capture"
                          fill
                          sizes="150px"
                          style={{
                            objectPosition: `${30 + index * 10}% center`,
                          }}
                        />
                        <span className="video-length">
                          {metricText(v.length_s, fixtures.queries.status)}s
                        </span>
                        <span className="view-count">
                          {metricText(v.views, fixtures.queries.status)}K views
                        </span>
                      </span>
                      <span>
                        {fixtures.queries.status === "final"
                          ? v.handle
                          : "@[handle]"}
                      </span>
                      <small>[N]× account size</small>
                    </button>
                  ))}
                </div>
              </Panel>
            );
          })}
        </div>
      )}
      {!["no-results", "could-not-load", "loading"].includes(variant) && (
        <div className="actions section-actions">
          <Button onClick={() => navigate("scripts")}>
            See scripts and shot list →
          </Button>
          <Button
            tone="secondary"
            onClick={() => {
              setChannel("All");
              broaden();
            }}
          >
            Broaden the search
          </Button>
          <span className="muted small">
            Next: Sara&apos;s scripts and Maher&apos;s shot list
          </span>
        </div>
      )}
      {source && (
        <Dialog title="Source video" drawer onClose={() => setSource(null)}>
          <p className="overline">SOURCE VIDEO · {source.platform}</p>
          <div className="source-image">
            <Image
              src={source.thumbnail ?? "/design/f62de3013c227fd0.png"}
              alt="Sample thumbnail, not a source clip"
              fill
              sizes="420px"
            />
          </div>
          <p>
            {fixtures.queries.status === "final" ? source.handle : "@[handle]"}
          </p>
          <div className="source-metrics">
            {[
              ["Views", metricText(source.views, fixtures.queries.status)],
              ["Likes", "[N]"],
              ["Views vs followers", "[N]×"],
              [
                "Length",
                metricText(source.length_s, fixtures.queries.status) + "s",
              ],
            ].map(([label, value]) => (
              <div key={label}>
                <small>{label}</small>
                <p>{value}</p>
              </div>
            ))}
          </div>
          <p className="overline">WHY MAHER PICKED IT</p>
          <p>
            {
              fixtures.formats.output.formats.find(
                (f) => f.id === source.formatId,
              )?.why
            }
          </p>
          <p className="overline">FIRST 3 SECONDS</p>
          <p>
            No opening frames or transcript have been captured for this source
            yet.
          </p>
          <div className="chips">
            <Chip>Transcript: not captured</Chip>
            <Chip>Frames: not available</Chip>
          </div>
          <div className="actions">
            <Button
              onClick={() => {
                setRun((s) => ({
                  ...s,
                  referenceIds: [
                    ...new Set([
                      ...s.referenceIds,
                      `${source.formatId}:${source.id}`,
                    ]),
                  ],
                }));
                setSource(null);
              }}
            >
              {run.referenceIds.includes(`${source.formatId}:${source.id}`)
                ? "Reference selected"
                : "Use as a reference"}
            </Button>
            {source.url && fixtures.queries.status === "final" ? (
              <a
                className="button secondary"
                href={source.url}
                target="_blank"
                rel="noreferrer"
              >
                Open on {source.platform}
              </a>
            ) : (
              <Button disabled tone="secondary">
                Source link not captured
              </Button>
            )}
          </div>
        </Dialog>
      )}
    </main>
  );
}
