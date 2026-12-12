# Agents: where their files live, their skills, and their connections

Answers three questions: where do the agent files reside, what skills does each agent have, and what is connected. Everything here was read from the Hermes profiles on the owner's machine on 2026-12-12. **Nothing in this file was run end to end for this app.**

## 1. Where the agent files live

| Layer | Location | What it is |
|---|---|---|
| **Live agents (source of truth)** | `~/.hermes/profiles/<name>/` on the owner's machine | Each agent is a Hermes profile with its own `SOUL.md`, `skills/`, `config.yaml`, `.env`, memory and sessions. |
| **Definition snapshot (this repo)** | `agents/<name>/` | A sanitised copy: `SOUL.md`, every real skill, and an `agent.json` manifest. For reading and for Devin. |
| **Portraits** | `public/agents/<name>-<state>.webp` | Six states each: idle, working, needs-ok, blocked, paused, done. |
| **Saved outputs (what the demo plays)** | `fixtures/` | One JSON file per agent step. See [fixtures/README.md](../fixtures/README.md). |
| **App** | not built yet | Plays the fixtures. It does **not** run Hermes. |

**Important:** the deployed app is a replay. The agents' skills and connections exist so a person can run the agents in Hermes once to **capture** the real fixtures. They are not called at demo time.

### What was left out of the repo copy
Secrets and tokens (`.env`, `mcp-tokens/`, `auth.json`), sessions, memories, logs, caches, databases, the skills-hub index, `config.yaml`, and **Rishi** (replaced by Maher). Personal lines were rewritten: the owner's name in skill author lines, one Oriane workspace name, and the owner-specific paragraph of Maher's `SOUL.md`. The generic first paragraph of every `SOUL.md` is unchanged.

## 2. Skills per agent

| Agent | Skills (as found in the profile) | Fits the role in the plan? |
|---|---|---|
| **Nora** | `growth-strategy-orchestrator` | **Partly.** It plans, sequences and reviews growth work across agents. It does not search videos. |
| **Maher** | `brand-memory`, `brief-intake`, `clip-qc`, `competitor-teardown`, `composio-connections`, `cost-governance`, `creative-direction`, `edit-assembly`, `generation-handoff`, `maher` (router plus references and 8 scripts), `mena-localisation`, `oriane-pattern-research`, `platform-specs`, `rights-and-compliance`, `shortform-hooks` | **Yes.** Covers analysis, shot lists, Kling handoff, frame-level QC, cost gates. |
| **Sara** | `grounded-citations`, `humanizer`, `seo-content-writer` | **Partly.** Long-form and SEO writing. No short-form hook or script skill. |
| **Adam** | `local-paid-media` | **Partly.** Nothing does outlier or account-size ranking. |
| **Ronnie** | `creative`, `local-growth-operator`, `research`, `web` | Hero video only. |
| **Aladdin** | `blocked-page-recovery`, `conversion-site-builder` | Hero video only. |

## 3. Connections per agent

| Agent | Connections in the Hermes profile | Secret names (values never in the repo) |
|---|---|---|
| **Maher** | `oriane` (MCP over HTTP, bearer token), `higgsfield` (MCP over HTTP, OAuth, with a tool whitelist). His config also lists `figma`, `figma-remote` and `gtm` (enabled) and `mythex` (disabled), none of which the app needs. | `MCP_ORIANE_API_KEY` |
| **Nora, Sara, Adam, Ronnie, Aladdin** | **None.** No MCP servers configured. | none for this app |

Every profile's `.env` also holds a DeepSeek key and a Google Places key. The app uses neither. The owner's rule stands: ask before any Places API call.

**Not verified:** I did not test either connection. The owner said Higgsfield is connected through Composio, but Maher's config shows a direct Higgsfield MCP entry (OAuth) plus a `composio-connections` audit skill, so which path is live is unconfirmed. The hero clips were generated through a separate Higgsfield connection in Claude, not through Maher.

## 4. Gaps between the plan and the profiles

The plan gives roles that the current profiles cannot all do:

1. **Nora cannot run Oriane searches.** The plan has her finding the winners; her profile has no Oriane skill and no key. Maher's `oriane-pattern-research` does that step.
2. **Sara has no short-form skill.** Maher's `shortform-hooks` is the nearest.
3. **Adam cannot do the outlier comparison.** Nothing in his profile normalises performance by account size.

**Options (owner decides):**
- **A. Keep it honest and simple (recommended for the hackathon).** Maher runs all the Oriane and video steps and writes the shared files. Nora, Sara and Adam's outputs are captured by prompting them with Maher's results, and the screens label whichever agent actually produced each file. No profile changes.
- **B. Equip the other agents.** Copy `oriane-pattern-research` (and the key) into Nora and `shortform-hooks` into Sara, and write a ranking skill for Adam. This **copies the Oriane key into more profiles and edits the owner's Hermes setup**, so it needs the owner's explicit go-ahead. It has not been done.

## 5. Setup checklist for a capture run (done by a person in Hermes, not by the app)

1. Confirm `MCP_ORIANE_API_KEY` exists in Maher's `.env` (name only; never paste it anywhere).
2. Check the Oriane wallet allowance before pulling (Oriane bills per returned item).
3. Confirm the Higgsfield MCP is authorised in Maher's profile and the **700-credit cap** is set. Maher must state model, duration and estimated credits and get approval before each render.
4. Run the chain in [fixtures/README.md](../fixtures/README.md) and save each output as its fixture file, flipping `status` from `example` to `final`.
5. Reconcile the credit ledger against Higgsfield's own transaction list. The hero video run spent 64 credits against a 49 tally, a 15-credit difference that is unexplained.

`.env.example` at the repo root lists the only variable names the app might ever read. It needs no values for the demo.
