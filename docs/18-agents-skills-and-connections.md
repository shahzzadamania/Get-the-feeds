# Agents: where their files live, their skills, and their connections

Answers three questions: where do the agent files reside, what skills does each agent have, and what is connected. Everything here was read from the Hermes profiles on the owner's machine on 2026-12-12, then Nora, Sara and Adam were equipped the same day (section 4). **Nothing in this file was run end to end for this app.**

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
| **Nora** | `growth-strategy-orchestrator`, `oriane-pattern-research` (added 12 Dec) | **Yes, once tested.** The new skill runs the Oriane search and writes the Pattern Report. |
| **Maher** | `brand-memory`, `brief-intake`, `clip-qc`, `competitor-teardown`, `composio-connections`, `cost-governance`, `creative-direction`, `edit-assembly`, `generation-handoff`, `maher` (router plus references and 8 scripts), `mena-localisation`, `oriane-pattern-research`, `platform-specs`, `rights-and-compliance`, `shortform-hooks` | **Yes.** Covers analysis, shot lists, Kling handoff, frame-level QC, cost gates. |
| **Sara** | `grounded-citations`, `humanizer`, `seo-content-writer`, `shortform-hooks` (added 12 Dec) | **Yes, once tested.** Hooks come from Maher's short-form skill. |
| **Adam** | `local-paid-media`, `outlier-ranking` (new, draft v0.1.0, 12 Dec) | **Draft.** Ranks ideas against outliers normalised by account size. Never run on real data. |
| **Ronnie** | `creative`, `local-growth-operator`, `research`, `web` | Hero video only. |
| **Aladdin** | `blocked-page-recovery`, `conversion-site-builder` | Hero video only. |

## 3. Connections per agent

| Agent | Connections in the Hermes profile | Secret names (values never in the repo) |
|---|---|---|
| **Maher** | `oriane` (MCP over HTTP, bearer token), `higgsfield` (MCP over HTTP, OAuth, with a tool whitelist). His config also lists `figma`, `figma-remote` and `gtm` (enabled) and `mythex` (disabled), none of which the app needs. | `MCP_ORIANE_API_KEY` |
| **Nora** | `oriane` (MCP over HTTP, bearer token), added 12 Dec with the same URL and env-var reference as Maher's | `MCP_ORIANE_API_KEY` (copied from Maher's profile) |
| **Sara, Adam, Ronnie, Aladdin** | **None.** No MCP servers configured. Adam deliberately has no Oriane access. | none for this app |

Every profile's `.env` also holds a DeepSeek key and a Google Places key. The app uses neither. The owner's rule stands: ask before any Places API call.

**Not verified:** I did not test either connection. The owner said Higgsfield is connected through Composio, but Maher's config shows a direct Higgsfield MCP entry (OAuth) plus a `composio-connections` audit skill, so which path is live is unconfirmed. The hero clips were generated through a separate Higgsfield connection in Claude, not through Maher.

## 4. Gaps between the plan and the profiles (closed on 2026-12-12, not yet tested)

The plan gave roles the original profiles could not do. On 2026-12-12 the owner chose to equip the agents, and this was done in Hermes:

1. **Nora** now has `oriane-pattern-research` (with its Oriane API reference copied into the skill, and a short note that she writes the Pattern Report and hands it to Maher), an `oriane` MCP entry in her config, and `MCP_ORIANE_API_KEY` in her `.env`. Timestamped backups of her config and `.env` were made first.
2. **Sara** now has Maher's `shortform-hooks` skill (one file, no dependencies).
3. **Adam** now has a **new** skill, `outlier-ranking`, written for this app. It reuses Maher's normalisation formulas (views per follower, engagement per view, age) and ranks by evidence strength, fit and effort with a confidence level. It is marked draft v0.1.0 and has never run on real data. He has **no Oriane key** on purpose and works from saved results.

**What was checked:** the edited configs still parse, Nora's config differs from her backup only by the new `oriane` block, the key is in her `.env` with owner-only permissions, and `hermes skills list` shows each new skill as enabled for its profile.
**What was NOT checked:** the Oriane connection from Nora's profile was not called (Oriane bills per item), no skill was run, and Hermes may need a restart or a new session before running agents pick the changes up.
**Trade-off to know:** the Oriane key now lives in two profiles, so rotating it means updating both.

## 5. Setup checklist for a capture run (done by a person in Hermes, not by the app)

1. Confirm `MCP_ORIANE_API_KEY` exists in Maher's `.env` (name only; never paste it anywhere).
2. Check the Oriane wallet allowance before pulling (Oriane bills per returned item).
3. Confirm the Higgsfield MCP is authorised in Maher's profile and the **700-credit cap** is set. Maher must state model, duration and estimated credits and get approval before each render.
4. Run the chain in [fixtures/README.md](../fixtures/README.md) and save each output as its fixture file, flipping `status` from `example` to `final`.
5. Reconcile the credit ledger against Higgsfield's own transaction list. The hero video run spent 64 credits against a 49 tally, a 15-credit difference that is unexplained.

`.env.example` at the repo root lists the only variable names the app might ever read. It needs no values for the demo.
