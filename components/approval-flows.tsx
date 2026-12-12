"use client";
import { useEffect, useMemo, useState } from "react";
import { fixtures, type Decision } from "@/lib/fixtures";
import { scenarioChoices, type RunState } from "@/lib/demo-state";
import { downloadFile, makeCsv, makePdf, type ExportItem } from "@/lib/export";
import { canGenerate } from "@/lib/credits";
import { useRun } from "./run-provider";
import type { FlowProps } from "./research-flows";
import {
  AgentState,
  Banner,
  Button,
  Chip,
  Dialog,
  Panel,
  Skeleton,
  Title,
} from "./ui";
type Choices = RunState["choices"];

export function ApprovalFlow({ initial, forced, navigate }: FlowProps) {
  const { run, setRun } = useRun();
  const [variant, setVariant] = useState(initial);
  const [choices, setChoices] = useState<Choices>(() =>
    forced ? scenarioChoices(initial) : run.choices,
  );
  const [expanded, setExpanded] = useState<string | null>(
    initial === "idea-open" ? "wed" : null,
  );
  const [editing, setEditing] = useState<string | null>(
    initial === "editing-a-hook" ? "tue" : null,
  );
  const [hook, setHook] = useState(
    initial === "editing-a-hook" ? (run.choices.tue?.hook ?? "") : "",
  );
  const [confirm, setConfirm] = useState(initial === "confirm");
  const [swapping, setSwapping] = useState<string | null>(
    initial === "another-idea" ? "wed" : null,
  );
  const [notice, setNotice] = useState("");
  const approved = Object.values(choices).filter(
    (c) => c.decision === "approved",
  ).length;
  const skipped = Object.values(choices).filter(
    (c) => c.decision === "skipped",
  ).length;
  const total = fixtures.ranking.output.ideas.length;
  const pending = total - approved - skipped;
  const locked = variant === "saving";
  const update = (id: string, patch: Partial<Choices[string]>) => {
    if (locked) return;
    const next = { ...choices, [id]: { ...choices[id], ...patch } };
    setChoices(next);
    setRun((s) => ({ ...s, choices: next }));
    setVariant("default");
  };
  useEffect(() => {
    // A forced loading frame is a preview, not the user's Save action.
    if (variant !== "saving" || (forced && initial === "saving")) return;
    const t = setTimeout(() => {
      setRun((s) => ({
        ...s,
        choices,
        savedChoices: structuredClone(choices),
      }));
      navigate("week");
    }, 900);
    return () => clearTimeout(t);
  }, [variant, choices, navigate, setRun, forced, initial]);
  useEffect(() => {
    if (!swapping) return;
    const t = setTimeout(() => {
      const replacement = fixtures.ranking.output.replacementIdeas[0];
      if (replacement) {
        setChoices((previous) => ({
          ...previous,
          [swapping]: {
            decision: "pending",
            hook: replacement.hook,
            clipApproved: false,
          },
        }));
        setNotice("Saved replacement idea ready.");
      } else {
        setNotice(
          "Demo state: no replacement is included in this saved run. Your original idea is kept; Restore returns it to the queue.",
        );
      }
      setSwapping(null);
    }, 1600);
    return () => clearTimeout(t);
  }, [swapping]);
  const save = () => {
    setConfirm(false);
    setVariant("saving");
  };
  const restoreAll = () => {
    const next = Object.fromEntries(
      Object.entries(choices).map(([id, c]) => [
        id,
        { ...c, decision: "pending" as Decision },
      ]),
    );
    setChoices(next);
    setRun((s) => ({ ...s, choices: next }));
    setVariant("default");
  };
  return (
    <main className="app-content">
      <Title eyebrow="YOUR WEEK" title="Approve your week">
        <p>
          Adam ranked these [N] ideas from what is winning. Approve, edit or
          skip each one. Nothing is posted.
        </p>
      </Title>
      {notice && <Banner title={notice} />}
      {locked && (
        <Banner title="Saving your week">
          <p>Please keep this page open. Nothing is posted.</p>
        </Banner>
      )}
      {variant === "could-not-save" && (
        <Banner title="We could not save your week" error>
          <p>
            Your choices are kept on this page. Check your connection and try
            again.
          </p>
          <Button onClick={save}>Try again</Button>
        </Banner>
      )}
      {skipped === total && (
        <Banner title="You skipped every idea">
          <p>
            Nothing will be scheduled this week. Restore them, or ask Adam for a
            fresh set.
          </p>
          <div className="actions">
            <Button onClick={restoreAll}>Restore all</Button>
            <Button
              tone="secondary"
              onClick={() => {
                setNotice(
                  "Demo state: this saved run includes one example week, not a fresh set. Restore all to keep deciding; no live request was made.",
                );
              }}
            >
              Ask for a new week
            </Button>
          </div>
        </Banner>
      )}
      <div className="approval-grid">
        <div className="approval-list">
          {fixtures.ranking.output.ideas.map((idea) => {
            const choice = choices[idea.id] ?? {
              decision: "pending",
              hook: idea.hook,
              clipApproved: false,
            };
            const isEditing = editing === idea.id;
            return (
              <article
                className={`panel approval-item ${choice.decision}`}
                key={idea.id}
              >
                <div className="day-label">
                  <h2>{idea.day}</h2>
                  <span>{idea.time}</span>
                </div>
                <div className="idea-body">
                  {swapping === idea.id ? (
                    <>
                      <Skeleton lines={2} />
                      <Chip>Sara is writing another idea</Chip>
                      <Button
                        tone="secondary"
                        onClick={() => setSwapping(null)}
                      >
                        Cancel
                      </Button>
                    </>
                  ) : isEditing ? (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (locked) return;
                        if (hook.trim()) {
                          update(idea.id, { hook: hook.trim() });
                          setEditing(null);
                        }
                      }}
                    >
                      <label htmlFor={`hook-${idea.id}`}>Hook</label>
                      <textarea
                        id={`hook-${idea.id}`}
                        value={hook}
                        disabled={locked}
                        onChange={(e) => setHook(e.target.value)}
                        autoFocus
                      />
                      <p className="helper">
                        Sara rewrites the script to match your change.
                      </p>
                      <div className="actions">
                        <Button type="submit" disabled={locked || !hook.trim()}>
                          Save change
                        </Button>
                        <Button
                          tone="secondary"
                          disabled={locked}
                          onClick={() => setEditing(null)}
                        >
                          Cancel
                        </Button>
                      </div>
                    </form>
                  ) : (
                    <>
                      <button
                        className="idea-title"
                        aria-expanded={expanded === idea.id}
                        onClick={() =>
                          setExpanded(expanded === idea.id ? null : idea.id)
                        }
                        disabled={locked}
                      >
                        {choice.hook}
                      </button>
                      <p>{idea.why}</p>
                      <div className="idea-bottom">
                        <div className="chips">
                          <Chip>{idea.format}</Chip>
                          <Chip>Source @[handle]</Chip>
                          <Chip
                            tone={
                              idea.confidence === "High" ? "accent" : "neutral"
                            }
                          >
                            Confidence {idea.confidence}
                          </Chip>
                        </div>
                        <div className="actions">
                          {choice.decision === "approved" ? (
                            <>
                              <Chip tone="gold">Approved</Chip>
                              <Button
                                tone="secondary"
                                disabled={locked}
                                onClick={() =>
                                  update(idea.id, { decision: "pending" })
                                }
                              >
                                Undo
                              </Button>
                            </>
                          ) : choice.decision === "skipped" ? (
                            <>
                              <Chip>Skipped</Chip>
                              <Button
                                tone="secondary"
                                disabled={locked}
                                onClick={() =>
                                  update(idea.id, { decision: "pending" })
                                }
                              >
                                Restore
                              </Button>
                              <Button
                                tone="ghost"
                                disabled={locked}
                                onClick={() => setSwapping(idea.id)}
                              >
                                Another idea
                              </Button>
                            </>
                          ) : (
                            <>
                              <Button
                                disabled={locked}
                                onClick={() =>
                                  update(idea.id, { decision: "approved" })
                                }
                              >
                                Approve
                              </Button>
                              <Button
                                tone="secondary"
                                disabled={locked}
                                onClick={() => {
                                  setEditing(idea.id);
                                  setHook(choice.hook);
                                }}
                              >
                                Edit
                              </Button>
                              <Button
                                tone="secondary"
                                disabled={locked}
                                onClick={() =>
                                  update(idea.id, { decision: "skipped" })
                                }
                              >
                                Skip
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    </>
                  )}
                  {expanded === idea.id && !isEditing && (
                    <div className="idea-detail">
                      <p className="overline">
                        WHY ADAM RANKED THIS{" "}
                        {idea.id === "wed" ? "THIRD" : "HERE"}
                      </p>
                      <p>
                        Adam compared [N] ordering-format videos from accounts
                        of a similar size. They kept viewers longer than plain
                        plate shots and held up across Instagram and TikTok.
                        Confidence is medium because only [N] videos had full
                        frame data.
                      </p>
                      <p className="overline">SOURCE VIDEOS</p>
                      <Button tone="ghost" onClick={() => navigate("videos")}>
                        @[handle] · [N]× →
                      </Button>
                      <p className="overline">MAHER&apos;S SHOT LIST</p>
                      <div className="chips">
                        <Chip>[N] shots</Chip>
                        <Chip>[N] seconds</Chip>
                        <Chip>Kling 3.0</Chip>
                      </div>
                      <Button
                        tone="secondary"
                        onClick={() => setSwapping(idea.id)}
                      >
                        Another idea
                      </Button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
        <Panel className="week-panel">
          <h2>Your 7 days</h2>
          <div className="week-summary">
            {fixtures.ranking.output.ideas.map((idea) => (
              <div className="spread" key={idea.id}>
                <span>
                  {idea.day} · {idea.format}
                </span>
                <Chip
                  tone={
                    choices[idea.id]?.decision === "approved"
                      ? "gold"
                      : "neutral"
                  }
                >
                  {swapping === idea.id
                    ? "New idea coming"
                    : choices[idea.id]?.decision === "approved"
                      ? "Approved"
                      : choices[idea.id]?.decision === "skipped"
                        ? "Skipped"
                        : "To decide"}
                </Chip>
              </div>
            ))}
          </div>
          <p aria-live="polite">
            {approved} approved · {skipped} skipped · {pending} to decide
          </p>
          <p className="helper">
            Nothing is posted. Approved ideas go into your week, and you export
            it on the next screen.
          </p>
          <Button
            loading={locked}
            disabled={!approved || !!swapping}
            onClick={() => (pending ? setConfirm(true) : save())}
          >
            {locked
              ? "Saving your week"
              : approved
                ? `Approve ${approved} and see my week →`
                : "Approve and see my week →"}
          </Button>
        </Panel>
      </div>
      {!confirm && (
        <AgentState
          agent={
            swapping
              ? "sara"
              : locked || variant === "could-not-save"
                ? "nora"
                : "adam"
          }
          state={
            swapping || locked
              ? "working"
              : variant === "could-not-save"
                ? "blocked"
                : "needs-ok"
          }
        />
      )}
      {confirm && (
        <Dialog
          title={`Approve ${approved} ideas?`}
          onClose={() => setConfirm(false)}
        >
          <p>
            {fixtures.ranking.output.ideas
              .filter((i) => choices[i.id]?.decision === "approved")
              .map((i) => i.day)
              .join(", ")}{" "}
            go into your week. {skipped} skipped and {pending} still undecided
            stay out. Nothing is posted.
          </p>
          <div className="actions">
            <Button onClick={save}>Approve and see my week</Button>
            <Button tone="secondary" onClick={() => setConfirm(false)}>
              Keep deciding
            </Button>
          </div>
        </Dialog>
      )}
    </main>
  );
}

export function WeekFlow({ initial, forced, navigate }: FlowProps) {
  const { run } = useRun();
  const [variant, setVariant] = useState(initial);
  const [choices, setChoices] = useState<Choices>(() =>
    forced
      ? initial === "nothing-approved"
        ? scenarioChoices("default")
        : scenarioChoices(initial)
      : (run.savedChoices ?? run.choices),
  );
  const [notice, setNotice] = useState("");
  const [pdf, setPdf] = useState<Uint8Array | null>(null);
  const [working, setWorking] = useState(false);
  const items = useMemo<ExportItem[]>(
    () =>
      fixtures.ranking.output.ideas
        .filter((i) => choices[i.id]?.decision === "approved")
        .map((i) => ({
          ...i,
          hook: choices[i.id].hook,
          clipApproved: choices[i.id].clipApproved,
        })),
    [choices],
  );
  const csv = useMemo(() => makeCsv(items), [items]);
  const missing = items.filter((i) => !i.clipApproved).length;
  const exportWeek = async () => {
    setVariant("exporting");
    try {
      const result = await makePdf(items);
      setPdf(result);
      setVariant("export-ready");
    } catch {
      setVariant("export-failed");
    }
  };
  useEffect(() => {
    if (initial !== "exporting" && initial !== "export-ready") return;
    let cancelled = false;
    makePdf(items)
      .then((result) => {
        if (!cancelled) {
          setPdf(result);
          setVariant("export-ready");
        }
      })
      .catch(() => {
        if (!cancelled) setVariant("export-failed");
      });
    return () => {
      cancelled = true;
    };
  }, [initial, items]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(csv);
      setNotice("Calendar CSV copied. Nothing was posted.");
    } catch {
      setNotice(
        "Clipboard unavailable. Download the CSV for your calendar instead.",
      );
    }
  };
  const replayClips = () => {
    if (!canGenerate(run.spent)) {
      setNotice(
        "The credit limit is reached. Keep your week without new clips.",
      );
      return;
    }
    setWorking(true);
  };
  useEffect(() => {
    if (!working) return;
    const t = setTimeout(() => {
      const captured =
        fixtures.v1.status === "final" && !!fixtures.v1.output.clip;
      if (captured) {
        setChoices((previous) =>
          Object.fromEntries(
            Object.entries(previous).map(([id, c]) => [
              id,
              c.decision === "approved" ? { ...c, clipApproved: true } : c,
            ]),
          ),
        );
        setNotice(
          "Saved clips attached. No credits were deducted by this replay.",
        );
      } else {
        setNotice(
          "Demo state: no clips are included for these ideas in the saved run. Your approved week is kept; Skip clips continues without them.",
        );
      }
      setWorking(false);
      setVariant("approved");
    }, 1100);
    return () => clearTimeout(t);
  }, [working]);
  return (
    <main className="app-content">
      <Title
        eyebrow="YOUR WEEK"
        title={items.length ? "Your week is approved" : "Your week is empty"}
      >
        <p>
          {items.length
            ? `${items.length} ideas are in your week. Nothing has been posted.`
            : "You have not approved any ideas yet."}
        </p>
      </Title>
      {notice && <Banner title={notice} />}
      {!items.length ? (
        <Panel className="empty">
          <h2>No approved ideas yet</h2>
          <p>
            Approve at least one idea and it appears here as a day in your week.
          </p>
          <Button onClick={() => navigate("approve")}>
            Back to your ideas
          </Button>
        </Panel>
      ) : (
        <>
          {variant === "clips-missing" && missing > 0 && (
            <Banner
              title={`Only ${items.length - missing} of ${items.length} ideas has a video clip`}
            >
              <p>
                Maher can make the other {missing} with Kling 3.0 for about [N]
                credits. You would have about [N] of 700 left.
              </p>
              <div className="actions">
                <Button
                  disabled={!canGenerate(run.spent)}
                  loading={working}
                  onClick={replayClips}
                >
                  Ask Maher for {missing} clips
                </Button>
                <Button tone="secondary" onClick={() => setVariant("approved")}>
                  Skip clips
                </Button>
              </div>
            </Banner>
          )}
          {variant === "export-failed" && (
            <Banner title="We could not make your files" error>
              <p>
                Your week is saved. The PDF font supports Latin text; other
                scripts can be downloaded losslessly as CSV.
              </p>
              <Button onClick={exportWeek}>Try again</Button>
              <Button
                tone="secondary"
                onClick={() =>
                  downloadFile(
                    csv,
                    "text/csv;charset=utf-8",
                    "natashh-week-nothing-posted.csv",
                  )
                }
              >
                Download CSV instead
              </Button>
            </Banner>
          )}
          <div className="day-grid">
            {fixtures.ranking.output.ideas.map((idea) => {
              const c = choices[idea.id];
              return (
                <article
                  key={idea.id}
                  className={`panel day-card ${c?.decision === "approved" ? "approved" : "inactive"}`}
                >
                  <div className="day-top">
                    <h2>{idea.day}</h2>
                    <span className="muted small">{idea.time}</span>
                  </div>
                  {c?.decision === "approved" ? (
                    <>
                      <Chip>{idea.format}</Chip>
                      <p>{c.hook}</p>
                      <Chip tone={c.clipApproved ? "gold" : "neutral"}>
                        {c.clipApproved ? "● Clip approved" : "No clip yet"}
                      </Chip>
                    </>
                  ) : (
                    <>
                      <p>
                        {c?.decision === "skipped" ? "Skipped" : "Not decided"}
                      </p>
                      <small>Not in your week.</small>
                    </>
                  )}
                </article>
              );
            })}
          </div>
          {variant !== "export-ready" && (
            <Panel className="export-panel">
              <div>
                <h2>Take your week with you</h2>
                <p>
                  You get a PDF to share and a CSV for your own calendar.
                  Nothing is posted for you.
                </p>
              </div>
              <div className="actions">
                <Button loading={variant === "exporting"} onClick={exportWeek}>
                  {variant === "exporting"
                    ? "Preparing your files"
                    : "Export my week →"}
                </Button>
                <Button
                  tone="secondary"
                  disabled={variant === "exporting"}
                  onClick={copy}
                >
                  Copy to my calendar
                </Button>
              </div>
            </Panel>
          )}
          {variant === "export-ready" && (
            <Panel className="downloads">
              <Banner title="Your files are ready">
                <p>
                  Download them below. Files are rebuilt from this saved week,
                  not uploaded anywhere.
                </p>
              </Banner>
              <div className="spread">
                <div>
                  <strong>natashh-week-nothing-posted.pdf</strong>
                  <p className="helper">
                    To share with your team
                    {pdf ? ` · ${Math.ceil(pdf.byteLength / 1024)} KB` : ""}
                  </p>
                </div>
                <Button
                  disabled={!pdf}
                  onClick={() =>
                    pdf &&
                    downloadFile(
                      new Uint8Array(pdf).buffer,
                      "application/pdf",
                      "natashh-week-nothing-posted.pdf",
                    )
                  }
                >
                  Download PDF
                </Button>
              </div>
              <div className="spread">
                <div>
                  <strong>natashh-week-nothing-posted.csv</strong>
                  <p className="helper">
                    For your own calendar ·{" "}
                    {Math.ceil(new Blob([csv]).size / 1024)} KB
                  </p>
                </div>
                <Button
                  onClick={() =>
                    downloadFile(
                      csv,
                      "text/csv;charset=utf-8",
                      "natashh-week-nothing-posted.csv",
                    )
                  }
                >
                  Download CSV
                </Button>
              </div>
              <p>
                Nothing was posted. You decide when and where each idea goes
                live.
              </p>
            </Panel>
          )}
        </>
      )}
      <AgentState
        agent={variant === "clips-missing" ? "maher" : "nora"}
        state={
          !items.length
            ? "idle"
            : variant === "export-failed"
              ? "blocked"
              : variant === "exporting"
                ? "working"
                : variant === "clips-missing"
                  ? "needs-ok"
                  : "done"
        }
      />
    </main>
  );
}
