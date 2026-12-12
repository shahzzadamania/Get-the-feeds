"use client";
import { useState } from "react";
import {
  AgentList,
  AgentState,
  Banner,
  Button,
  Chip,
  Dialog,
  Header,
  Panel,
  Skeleton,
  Title,
} from "./ui";
export function ComponentGallery() {
  const [dialog, setDialog] = useState(false);
  const [state, setState] = useState("needs-ok");
  return (
    <div className="app-shell">
      <Header />
      <main className="app-content">
        <Title eyebrow="DEVELOPMENT" title="Natashh components">
          <p>
            Shared design primitives and all agent poses. Press D on any app
            route for every designed screen state.
          </p>
        </Title>
        <Panel>
          <h2>Actions</h2>
          <div className="actions">
            <Button>Primary →</Button>
            <Button tone="secondary">Secondary</Button>
            <Button tone="accent">Accent</Button>
            <Button tone="ghost">Ghost</Button>
            <Button disabled>Disabled</Button>
            <Button loading>Loading</Button>
            <Button tone="secondary" onClick={() => setDialog(true)}>
              Open modal
            </Button>
          </div>
        </Panel>
        <Panel>
          <h2>Chips and status</h2>
          <div className="chips">
            <Chip>Neutral</Chip>
            <Chip tone="accent">Working</Chip>
            <Chip tone="gold">Approved</Chip>
            <Chip tone="negative">Blocked</Chip>
          </div>
          <progress value={4} max={7} aria-label="Step 4 of 7" />
        </Panel>
        <Banner title="Saved replay">Nothing is posted.</Banner>
        <Banner title="Example failure" error>
          Your work is kept.
        </Banner>
        <AgentList statuses={["Done", "Working", "Waiting", "Blocked"]} />
        <Panel>
          <h2>Skeleton</h2>
          <Skeleton />
        </Panel>
        <Panel>
          <label htmlFor="agent-pose">Agent pose</label>
          <select
            id="agent-pose"
            value={state}
            onChange={(e) => setState(e.target.value)}
          >
            {["idle", "working", "needs-ok", "blocked", "paused", "done"].map(
              (s) => (
                <option key={s}>{s}</option>
              ),
            )}
          </select>
        </Panel>
        <AgentState state={state} />
        {dialog && (
          <Dialog title="Confirm your choice" onClose={() => setDialog(false)}>
            <p>Escape closes this dialog and returns focus.</p>
            <Button onClick={() => setDialog(false)}>Keep deciding</Button>
          </Dialog>
        )}
      </main>
    </div>
  );
}
