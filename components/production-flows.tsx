"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { fixtures } from "@/lib/fixtures";
import { canGenerate } from "@/lib/credits";
import { useRun } from "./run-provider";
import type { FlowProps } from "./research-flows";
import {
  AgentState,
  Avatar,
  Banner,
  Button,
  Chip,
  Panel,
  Skeleton,
  Title,
  CreditMeter,
} from "./ui";

export function ScriptsFlow({ initial, forced, navigate }: FlowProps) {
  const { run, setRun } = useRun();
  const [variant, setVariant] = useState(initial);
  const [tab, setTab] = useState(
    initial === "shot-list"
      ? "Shot list"
      : initial === "visual-direction"
        ? "Visual direction"
        : "Hooks and captions",
  );
  const [request, setRequest] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const edits = run.hookEdits;
  const [notice, setNotice] = useState("");
  useEffect(() => {
    if (
      !["writing", "maher-still-writing", "change-requested"].includes(variant)
    )
      return;
    if (forced && variant === initial) return;
    const t = setTimeout(() => {
      setVariant("hooks-and-captions");
      if (variant === "change-requested")
        setNotice(
          "Change request saved. The saved example draft is shown; no new agent response was generated.",
        );
    }, 1200);
    return () => clearTimeout(t);
  }, [variant, forced, initial]);
  const hooks = fixtures.scripts.output.formats[0]?.hooks ?? [];
  return (
    <main className="app-content">
      <Title
        eyebrow="SCRIPTS AND SHOT LIST"
        title="Scripts and shot list for Dish reveal in one shot"
      >
        <p>
          Sara writes the hooks and captions. Maher writes the shot list and
          visual direction. Each line cites the winning videos it comes from.
        </p>
      </Title>
      <div className="scripts-grid">
        <Panel className="chat-panel">
          {[
            [
              "nora",
              "Nora",
              "Handing over 4 formats from [N] videos. Starting with Dish reveal in one shot.",
            ],
            [
              "sara",
              "Sara",
              "I wrote 3 hooks, each with a script and a caption. Hook A follows the pattern from [N] winning videos.",
            ],
            [
              "maher",
              "Maher",
              "I wrote a 6-shot list for 15 seconds. Shot 3 is the riskiest to generate, because it needs steam to look right.",
            ],
          ].map(([id, name, message]) => (
            <div key={id} className="chat-message">
              <Avatar agent={id} />
              <div>
                <strong>{name}</strong>
                <p>
                  {variant === "writing"
                    ? id === "sara"
                      ? "Writing from the winning videos…"
                      : "Waiting for the saved draft…"
                    : id === "maher" && variant === "maher-still-writing"
                      ? "I am still writing the shot list. The test clip is not ready yet."
                      : id === "maher" && variant === "could-not-write"
                        ? "I could not finish the shot list. Your hooks and captions are kept."
                        : message}
                </p>
              </div>
            </div>
          ))}
          {run.changes.map((text, i) => (
            <p className="user-message" key={i}>
              {text}
            </p>
          ))}
          {variant === "change-requested" && run.changes.length === 0 && (
            <p className="user-message">
              Example request: make Hook B shorter.
            </p>
          )}
          {run.referenceIds.length > 0 && (
            <div className="selected-sources">
              <p className="overline">YOUR SELECTED REFERENCES</p>
              {run.referenceIds.map((ref) => {
                const [format, id] = ref.split(":");
                return (
                  <p key={ref}>
                    {fixtures.formats.output.formats.find(
                      (f) => f.id === format,
                    )?.name ?? "Saved source"}{" "}
                    · {id ?? format}
                  </p>
                );
              })}
            </div>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!request.trim()) return;
              setRun((s) => ({
                ...s,
                changes: [...s.changes, request.trim()],
              }));
              setRequest("");
              setVariant("change-requested");
            }}
          >
            <label htmlFor="change-request">Ask for a change</label>
            <input
              id="change-request"
              value={request}
              placeholder="For example: make hook B shorter"
              onChange={(e) => setRequest(e.target.value)}
            />
            <p className="helper">Sara and Maher update the draft</p>
            {request.trim() && (
              <Button type="submit" tone="secondary">
                Request change
              </Button>
            )}
          </form>
        </Panel>
        <Panel className="document-panel">
          <div className="spread">
            <div className="tabs" role="tablist" aria-label="Script documents">
              {["Hooks and captions", "Shot list", "Visual direction"].map(
                (t, i) => (
                  <button
                    key={t}
                    id={`tab-${i}`}
                    role="tab"
                    aria-selected={tab === t}
                    tabIndex={tab === t ? 0 : -1}
                    aria-controls="document-content"
                    className={`choice ${tab === t ? "selected" : ""}`}
                    onClick={() => setTab(t)}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                        e.preventDefault();
                        const next = (i + (e.key === "ArrowRight" ? 1 : 2)) % 3;
                        setTab(
                          [
                            "Hooks and captions",
                            "Shot list",
                            "Visual direction",
                          ][next],
                        );
                        document.getElementById(`tab-${next}`)?.focus();
                      }
                    }}
                  >
                    {t}
                  </button>
                ),
              )}
            </div>
            <Chip>Version 1 · Draft</Chip>
          </div>
          {notice && <Banner title={notice} />}
          {variant === "change-requested" && (
            <Banner title="Updating the saved draft">
              <p>
                Your request is in the chat. Example replay only; no new agent
                response is being generated.
              </p>
            </Banner>
          )}
          <div
            id="document-content"
            role="tabpanel"
            tabIndex={0}
            aria-labelledby={`tab-${["Hooks and captions", "Shot list", "Visual direction"].indexOf(tab)}`}
          >
            {variant === "could-not-write" ? (
              <>
                <Banner title="Maher could not write the shot list" error>
                  <p>
                    The request did not finish. Your hooks and captions are
                    kept.
                  </p>
                  <div className="actions">
                    <Button onClick={() => setVariant("maher-still-writing")}>
                      Try again
                    </Button>
                    <Button
                      tone="secondary"
                      onClick={() => navigate("approve")}
                    >
                      Continue with the hooks only
                    </Button>
                  </div>
                </Banner>
                <p className="overline">WHAT HAPPENS NEXT</p>
                <p>
                  With the hooks only, the plan can still be approved, but there
                  will be no test clip.
                </p>
              </>
            ) : variant === "writing" ||
              (variant === "maher-still-writing" &&
                tab !== "Hooks and captions") ? (
              <>
                <h2>Your agents are writing</h2>
                <p>
                  Sara and Maher are working from the winning videos. This takes
                  a few seconds.
                </p>
                <Skeleton lines={6} />
              </>
            ) : tab === "Hooks and captions" ? (
              <div className="hook-list">
                {hooks.map((hook, i) => (
                  <article
                    className={`hook-card ${run.selectedHook === hook.id ? "chosen" : ""} ${variant === "change-requested" && i === 1 ? "updating" : ""}`}
                    key={hook.id}
                  >
                    <div className="spread">
                      <p className="overline">{hook.label}</p>
                      <Chip>
                        {variant === "change-requested" && i === 1
                          ? "Updating"
                          : "Ready"}
                      </Chip>
                    </div>
                    {editing === hook.id ? (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (draft.trim()) {
                            setRun((s) => ({
                              ...s,
                              hookEdits: {
                                ...s.hookEdits,
                                [hook.id]: draft.trim(),
                              },
                              choices:
                                s.selectedHook === hook.id
                                  ? {
                                      ...s.choices,
                                      mon: {
                                        ...s.choices.mon,
                                        hook: draft.trim(),
                                      },
                                    }
                                  : s.choices,
                            }));
                            setEditing(null);
                          }
                        }}
                      >
                        <label htmlFor="script-hook">Hook</label>
                        <textarea
                          id="script-hook"
                          value={draft}
                          onChange={(e) => setDraft(e.target.value)}
                          autoFocus
                        />
                        <div className="actions">
                          <Button type="submit" disabled={!draft.trim()}>
                            Save change
                          </Button>
                          <Button
                            tone="secondary"
                            onClick={() => setEditing(null)}
                          >
                            Cancel
                          </Button>
                        </div>
                      </form>
                    ) : (
                      <h2>{edits[hook.id] ?? hook.text}</h2>
                    )}
                    <p>{hook.script}</p>
                    <p className="helper">Caption: {hook.caption}</p>
                    <div className="spread">
                      <Chip tone="gold">
                        Based on [N] videos in{" "}
                        {fixtures.formats.output.formats[i]?.name ??
                          "Dish reveal in one shot"}
                      </Chip>
                      <div className="actions">
                        <Button
                          tone="secondary"
                          onClick={() => {
                            setEditing(hook.id);
                            setDraft(edits[hook.id] ?? hook.text);
                          }}
                        >
                          Edit
                        </Button>
                        <Button
                          onClick={() =>
                            setRun((s) => ({
                              ...s,
                              selectedHook: hook.id,
                              choices: {
                                ...s.choices,
                                mon: {
                                  ...s.choices.mon,
                                  hook: edits[hook.id] ?? hook.text,
                                },
                              },
                            }))
                          }
                        >
                          {run.selectedHook === hook.id
                            ? "Hook selected"
                            : "Use this hook"}
                        </Button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : tab === "Shot list" ? (
              <>
                <div className="chips context-chips">
                  <Chip>6 shots</Chip>
                  <Chip>15 seconds</Chip>
                  <Chip>9:16 vertical</Chip>
                  <Chip tone="gold">Shot 3 is the riskiest to generate</Chip>
                </div>
                <div className="table-scroll">
                  <table>
                    <thead>
                      <tr>
                        {[
                          "#",
                          "Time",
                          "Shot",
                          "Movement",
                          "What happens",
                          "Source",
                        ].map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {fixtures.shotlist.output.shots.map((shot) => (
                        <tr key={shot.n} className={shot.risky ? "risky" : ""}>
                          <td>{shot.n}</td>
                          <td>{shot.timeS}</td>
                          <td>{shot.shot}</td>
                          <td>{shot.movement}</td>
                          <td>{shot.happens}</td>
                          <td>
                            <Chip>Source [N]</Chip>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="overline">WHY THIS ORDER</p>
                <p>
                  The dish appears in the first second, as in [N] of the winning
                  videos. {fixtures.report.output.textOverlays}
                </p>
              </>
            ) : (
              <div className="visual-direction">
                <p className="overline">PALETTE</p>
                <div className="palette">
                  {fixtures.shotlist.output.visual.palette.map((color, i) => (
                    <div key={i}>{color}</div>
                  ))}
                </div>
                {[
                  ["LIGHT", fixtures.shotlist.output.visual.light],
                  ["LENSES AND CAMERA", fixtures.shotlist.output.visual.lenses],
                  [
                    "LOOK AND SOUND",
                    `${fixtures.shotlist.output.visual.look} ${fixtures.shotlist.output.visual.sound}`,
                  ],
                  [
                    "ON-SCREEN TEXT",
                    fixtures.shotlist.output.visual.onScreenText,
                  ],
                ].map(([label, text]) => (
                  <div key={label}>
                    <p className="overline">{label}</p>
                    <p>{text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
          {variant !== "could-not-write" && (
            <div className="actions section-actions">
              <Button
                onClick={() => navigate("review")}
                disabled={[
                  "writing",
                  "maher-still-writing",
                  "could-not-write",
                  "change-requested",
                ].includes(variant)}
              >
                Make the test clip →
              </Button>
              <Chip>Estimate: [N] of 700 credits</Chip>
              <span className="small muted">
                Maher shows the prompt and the cost before anything is sent
              </span>
            </div>
          )}
        </Panel>
      </div>
    </main>
  );
}

const scoreLabels = fixtures.qc.output.scores;
export function ReviewFlow({
  initial,
  forced,
  navigate,
  cap = false,
}: FlowProps) {
  const { run, setRun } = useRun();
  const [variant, setVariant] = useState(initial);
  const [editing, setEditing] = useState(false);
  const [prompt, setPrompt] = useState(
    initial === "revised-prompt" ? run.promptV2 : run.prompt,
  );
  const [position, setPosition] = useState(0);
  const [notice, setNotice] = useState("");
  const player = useRef<HTMLVideoElement>(null);
  const exhausted =
    cap || initial === "credit-limit-reached" || !canGenerate(run.spent);
  const spent = cap || initial === "credit-limit-reached" ? 700 : run.spent;
  const deferred =
    variant === "approved" && run.clipDisposition === "fix-in-edit";
  const version =
    variant === "generating-v2" || variant === "compare-v1-and-v2"
      ? "v2"
      : variant === "approved"
        ? (run.clipVersion ?? "v2")
        : "v1";
  const generation = version === "v1" ? fixtures.v1 : fixtures.v2;
  const actualClip =
    generation.status === "final" ? generation.output.clip : null;
  const generating = variant.startsWith("generating");
  useEffect(() => {
    if (!generating || (forced && variant === initial)) return;
    const t = setTimeout(
      () =>
        setVariant(
          variant === "generating-v2" ? "compare-v1-and-v2" : "review-of-v1",
        ),
      1500,
    );
    return () => clearTimeout(t);
  }, [generating, variant, forced, initial]);
  const generate = (v2 = false) => {
    const fixture = v2 ? fixtures.v2 : fixtures.v1;
    const estimate =
      typeof fixture.output.creditsEstimated === "number"
        ? fixture.output.creditsEstimated
        : null;
    if (exhausted || !canGenerate(run.spent, estimate)) {
      setVariant("credit-limit-reached");
      return;
    }
    setVariant(v2 ? "generating-v2" : "generating-v1");
  };
  const approve = (chosen: "v1" | "v2", fix = false) => {
    setRun((s) => ({
      ...s,
      clipVersion: chosen,
      clipDisposition: fix ? "fix-in-edit" : "approved",
      choices: {
        ...s.choices,
        mon: {
          ...s.choices.mon,
          clipApproved:
            !fix &&
            (chosen === "v1" ? fixtures.v1 : fixtures.v2).status === "final" &&
            !!(chosen === "v1" ? fixtures.v1 : fixtures.v2).output.clip,
        },
      },
    }));
    setNotice("");
    setVariant("approved");
  };
  const timestamp = (n: number) => `00:${n.toFixed(1).padStart(4, "0")}`;
  return (
    <main className="app-content">
      <Title eyebrow="VIDEO REVIEW" title="Shot 3 · Overhead sauce pour">
        <p>
          {generating
            ? "Replaying the saved generation response. Nothing is sent to Kling."
            : variant === "kling-did-not-return-a-clip"
              ? "The saved attempt returned no clip. Your shot list and prompt are kept."
              : variant === "ready-to-send"
                ? "Maher wrote the prompt. Nothing is sent to Kling until you approve."
                : variant === "revised-prompt"
                  ? "Maher rewrote the prompt. Check what changed before you spend credits."
                  : variant === "approved"
                    ? deferred
                      ? "Marked for editing. The clip is not approved."
                      : `Version ${run.clipVersion === "v1" ? "1" : "2"} approved`
                    : "Maher watched the clip frame by frame. Here is what he found."}
        </p>
      </Title>
      <div className="review-grid">
        <Panel className="player-panel">
          {variant === "ready-to-send" && (
            <>
              <h2>No clip yet</h2>
              <p>Kling 3.0 · 9:16 · 15 seconds</p>
              <p className="helper">
                From shot-list row 3 · overhead sauce pour
              </p>
            </>
          )}
          <div className="chips">
            <Chip>Shot 3</Chip>
            <Chip tone="accent">{version}</Chip>
          </div>
          <div className="clip-player">
            {actualClip ? (
              <video
                ref={player}
                src={actualClip}
                controls
                playsInline
                preload="metadata"
                poster={generation.output.poster}
                onTimeUpdate={(e) => setPosition(e.currentTarget.currentTime)}
              />
            ) : (
              <>
                <Image
                  src={generation.output.poster}
                  alt="Example frame; no saved Kling clip captured"
                  fill
                  sizes="390px"
                />
                <Button
                  tone="ghost"
                  className="play-button"
                  aria-label="Explain example frame"
                  onClick={() =>
                    setNotice(
                      "This is an example still. No saved Kling clip has been captured yet.",
                    )
                  }
                >
                  <span aria-hidden="true">▶</span>
                </Button>
                <span className="still-label">
                  Example frame · no saved clip
                </span>
              </>
            )}
          </div>
          <input
            type="range"
            min={0}
            max={15}
            step={0.1}
            value={position}
            aria-label="Clip timestamp"
            onChange={(e) => {
              const n = Number(e.target.value);
              setPosition(n);
              if (player.current) player.current.currentTime = n;
            }}
          />
          <div className="timeline-notes" aria-label="Timed QC notes">
            {fixtures.qc.output.notes.map((n, i) => (
              <button
                key={i}
                aria-label={`QC note ${timestamp(n.t0)}`}
                style={{ left: `${(n.t0 / 15) * 100}%` }}
                onClick={() => {
                  setPosition(n.t0);
                  if (player.current) player.current.currentTime = n.t0;
                }}
              />
            ))}
          </div>
          <div className="spread small muted">
            <span>{timestamp(position)}</span>
            <span>00:15</span>
          </div>
        </Panel>
        <Panel className="review-document">
          <CreditMeter spent={spent} />
          {notice && <Banner title={notice} />}
          {generating ? (
            <>
              <p className="overline">KLING 3.0 · SAVED REPLAY</p>
              <h2>
                {variant === "generating-v2"
                  ? "Replaying version 2"
                  : "Replaying version 1"}
              </h2>
              <p>
                No live generation. The saved response will appear in a moment.
              </p>
              <progress aria-label="Saved clip replay in progress" />
              <p className="overline">SUBMITTED PROMPT · {version}</p>
              <p className="prompt-copy">
                {version === "v2" ? run.promptV2 : run.prompt}
              </p>
              {version === "v2" && <p>Version 1 is kept for comparison.</p>}
              <Skeleton lines={5} />
              <Button
                tone="secondary"
                onClick={() =>
                  setVariant(
                    variant === "generating-v2"
                      ? "revised-prompt"
                      : "ready-to-send",
                  )
                }
              >
                Cancel
              </Button>
            </>
          ) : variant === "kling-did-not-return-a-clip" ? (
            <>
              <Banner title="Kling did not return a clip" error>
                <p>
                  Your shot list and prompt are safe. Nothing new has been
                  charged by this replay.
                </p>
              </Banner>
              <p className="overline">SUBMITTED PROMPT</p>
              <p className="prompt-copy">{run.prompt}</p>
              <p>Credits used for this attempt: [N]</p>
              <p>Cause not confirmed.</p>
              <div className="actions">
                <Button disabled={exhausted} onClick={() => generate()}>
                  Try again · about [N] credits
                </Button>
                <Button
                  tone="secondary"
                  onClick={() => {
                    setRun((s) => ({ ...s, clipSkipped: true }));
                    navigate("approve");
                  }}
                >
                  Continue without the clip
                </Button>
              </div>
            </>
          ) : variant === "credit-limit-reached" ? (
            <>
              <Banner title="You have used all 700 Higgsfield credits">
                <p>
                  Maher cannot make a new clip. Keep the current version or fix
                  it in the edit.
                </p>
              </Banner>
              <h2>Good start, but the steam fails</h2>
              <div className="chips">
                <p className="overline">MAHER&apos;S VERDICT</p>
                <Chip tone="gold">Regenerate</Chip>
              </div>
              <p>{fixtures.qc.output.reason}</p>
              <p className="overline">NOTES, WITH TIMES · EXAMPLE QC</p>
              {fixtures.qc.output.notes.map((n, i) => (
                <p key={i}>
                  <Chip>{timestamp(n.t0)}</Chip> {n.kind}: {n.text}
                </p>
              ))}
              <div className="actions">
                <Button disabled>Regenerate · about [N] credits</Button>
                <Button tone="secondary" onClick={() => approve("v1", true)}>
                  Fix in edit
                </Button>
                <Button tone="secondary" onClick={() => approve("v1")}>
                  Approve anyway
                </Button>
              </div>
            </>
          ) : variant === "approved" ? (
            <>
              <Banner
                title={
                  deferred ? "Fix in edit · not approved" : "Approved by you"
                }
              >
                <p>
                  {deferred
                    ? "The current version and notes are kept for your editor. No clip approval was recorded."
                    : "Your example-version choice is saved."}
                </p>
              </Banner>
              <h2>
                {deferred
                  ? "Marked for editing"
                  : `Version ${run.clipVersion === "v1" ? "1" : "2"} approved`}
              </h2>
              <p>
                Maher&apos;s notes and the prompt are saved with your choice.
              </p>
              <div className="qc-notes">
                {fixtures.qc.output.notes
                  .filter((n) => run.clipVersion === "v1" || n.kind === "Minor")
                  .map((n, i) => (
                    <p key={i}>
                      <Chip>{timestamp(n.t0)}</Chip> {n.text}
                    </p>
                  ))}
              </div>
              <p className="helper">
                {deferred
                  ? "Editing is deferred. No approval was recorded."
                  : actualClip
                    ? "Saved clip available."
                    : "Example approval only. A real clip has not been captured."}
              </p>
              <div className="actions">
                <Button onClick={() => navigate("approve")}>
                  See your week →
                </Button>
                <Button
                  tone="secondary"
                  disabled={exhausted}
                  onClick={() => setVariant("ready-to-send")}
                >
                  Make another clip
                </Button>
              </div>
            </>
          ) : variant === "ready-to-send" || variant === "revised-prompt" ? (
            <>
              <p className="overline">
                {variant === "ready-to-send"
                  ? "PROMPT FOR KLING 3.0"
                  : "WHAT CHANGED IN THE PROMPT"}
              </p>
              {variant === "revised-prompt" && (
                <div className="prompt-diff">
                  <div className="chips">
                    <Chip>v1</Chip>
                    <Chip tone="gold">v2 · revised</Chip>
                  </div>
                  <p className="overline">ADDED</p>
                  {fixtures.v2.output.diff?.added.map((line) => (
                    <p className="gold-text" key={line}>
                      + {line}
                    </p>
                  ))}
                  <p className="overline">REMOVED</p>
                  {fixtures.v2.output.diff?.removed.map((line) => (
                    <p className="muted" key={line}>
                      − <del>{line}</del>
                    </p>
                  ))}
                </div>
              )}
              <p className="overline">
                VERSION {variant === "ready-to-send" ? "1" : "2"} · WRITTEN BY
                MAHER
              </p>
              {editing ? (
                <div className="field">
                  <label htmlFor="kling-prompt">Kling prompt</label>
                  <textarea
                    id="kling-prompt"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    rows={7}
                  />
                  <Button
                    onClick={() => {
                      setRun((s) => ({
                        ...s,
                        ...(variant === "revised-prompt"
                          ? { promptV2: prompt }
                          : { prompt }),
                      }));
                      setEditing(false);
                    }}
                    disabled={!prompt.trim()}
                  >
                    Save prompt
                  </Button>
                </div>
              ) : (
                <p className="prompt-copy">
                  {variant === "revised-prompt" ? run.promptV2 : prompt}
                </p>
              )}
              <div className="cost-check">
                <p className="overline">COST CHECK · MAHER SAYS</p>
                <CreditMeter spent={spent} />
                <p>
                  {variant === "revised-prompt"
                    ? "This regeneration uses about [N] credits. You would have about [N] of 700 left. After this there is room for [N] more."
                    : "This test clip uses about [N] of your 700 credits. You would have about [N] left for one regeneration."}
                </p>
                <p className="helper">
                  Replaying a saved run. Nothing is sent to Kling.
                </p>
                <div className="actions">
                  <Button
                    disabled={exhausted || editing}
                    onClick={() => generate(variant === "revised-prompt")}
                  >
                    {variant === "revised-prompt"
                      ? "Regenerate as v2 · about [N] credits"
                      : "Send to Kling"}
                  </Button>
                  <Button
                    tone="secondary"
                    onClick={() => {
                      setPrompt(
                        variant === "revised-prompt"
                          ? run.promptV2
                          : run.prompt,
                      );
                      setEditing(true);
                    }}
                  >
                    Edit the prompt
                  </Button>
                  {variant === "revised-prompt" && (
                    <Button tone="ghost" onClick={() => approve("v1")}>
                      Keep v1
                    </Button>
                  )}
                </div>
              </div>
            </>
          ) : variant === "compare-v1-and-v2" ? (
            <>
              <p className="overline">COMPARE V1 AND V2 · EXAMPLE FRAMES</p>
              <h2>Version 2 fixes the steam and the spoon</h2>
              <p>
                One minor note stays: the plate edge is close to the caption
                area, which the edit can handle.
              </p>
              <div className="compare-frames">
                {[fixtures.v1, fixtures.v2].map((f, i) => (
                  <div key={i}>
                    <Chip tone={i ? "gold" : "neutral"}>Version {i + 1}</Chip>
                    {f.status === "final" && f.output.clip ? (
                      <video
                        src={f.output.clip}
                        controls
                        playsInline
                        poster={f.output.poster}
                      />
                    ) : (
                      <Image
                        src={f.output.poster}
                        width={230}
                        height={320}
                        alt={`Version ${i + 1} example still, not a captured clip`}
                      />
                    )}
                    {fixtures.v2.output.comparison?.map((s) => (
                      <p className="small" key={s.label}>
                        {s.label}: {i ? s.v2 : s.v1} / 10 · example
                      </p>
                    ))}
                  </div>
                ))}
              </div>
              <p>
                <Chip>00:11.0</Chip> <Chip>Minor</Chip> The plate edge is close
                to the bottom caption area.
              </p>
              <div className="actions">
                <Button onClick={() => approve("v2")}>Approve v2</Button>
                <Button tone="secondary" onClick={() => approve("v1")}>
                  Keep v1
                </Button>
                <Button
                  tone="secondary"
                  disabled={exhausted}
                  onClick={() => {
                    setNotice(
                      "Only v1 and v2 are available in this saved run. No third response is captured.",
                    );
                  }}
                >
                  Regenerate again
                </Button>
              </div>
            </>
          ) : (
            <>
              <p className="overline">MAHER&apos;S REVIEW · VERSION 1</p>
              <h2>Good start, but the steam fails</h2>
              <p className="overline score-heading">
                SCORES <span>Out of 10 · example scores</span>
              </p>
              <div className="scores">
                {scoreLabels.map((s) => (
                  <div className="score-row" key={s.label}>
                    <span>{s.label}</span>
                    <meter
                      min={0}
                      max={10}
                      value={s.value}
                      low={5}
                      high={7}
                      optimum={10}
                      aria-label={s.label}
                    />
                    <span>{s.value} / 10</span>
                  </div>
                ))}
              </div>
              <p className="overline">NOTES, WITH TIMES</p>
              <div className="qc-notes">
                {fixtures.qc.output.notes.map((note, i) => (
                  <button
                    key={i}
                    className="qc-note"
                    onClick={() => {
                      setPosition(note.t0);
                      if (player.current) player.current.currentTime = note.t0;
                    }}
                  >
                    <Chip>
                      {timestamp(note.t0)}
                      {note.t1 !== note.t0 ? `–${timestamp(note.t1)}` : ""}
                    </Chip>
                    <Chip tone={note.kind === "Problem" ? "gold" : "neutral"}>
                      {note.kind}
                    </Chip>
                    <span>{note.text}</span>
                  </button>
                ))}
              </div>
              <div className="cost-check">
                <div className="chips">
                  <p className="overline">MAHER SAYS</p>
                  <Chip tone="gold">Regenerate</Chip>
                </div>
                <p>{fixtures.qc.output.reason}</p>
                <div className="actions">
                  <Button
                    disabled={exhausted}
                    onClick={() => setVariant("revised-prompt")}
                  >
                    Regenerate · about [N] credits →
                  </Button>
                  <Button tone="secondary" onClick={() => approve("v1")}>
                    Approve anyway
                  </Button>
                  <Button tone="secondary" onClick={() => approve("v1", true)}>
                    Fix in edit
                  </Button>
                </div>
              </div>
            </>
          )}
        </Panel>
      </div>
      {[
        "ready-to-send",
        "revised-prompt",
        "approved",
        "credit-limit-reached",
        "generating-v1",
        "generating-v2",
      ].includes(variant) && (
        <AgentState
          agent="maher"
          state={
            generating
              ? "working"
              : deferred
                ? "paused"
                : variant === "approved"
                  ? "done"
                  : variant === "credit-limit-reached"
                    ? "paused"
                    : "needs-ok"
          }
        />
      )}
    </main>
  );
}
