---
name: brief-intake
description: "Ask the eight questions that actually change the work."
version: 1.0.0
author: Hermes Agent
license: MIT
metadata:
  hermes:
    tags: [brief, intake, preproduction, scope]
---

# Brief intake

## When to use
At the start of any new job, before research or direction. Skip it only if a completed `client.json` and a written brief already exist.

## The eight questions
Ask these in one message, numbered, with lettered options where the answer is a choice. Do not ask follow-ups that the brief already answers.

1. **Objective** — what has to change? (awareness / traffic / conversion / retention / launch) One primary only.
2. **Audience** — who exactly, and what do they currently believe? Age, language, city, and the objection that stops them buying.
3. **Platform + placement** — organic, paid, or both; which surfaces (TikTok, Reels, Shorts, Stories, in-app, screens); one primary surface.
4. **KPI and success line** — the number that decides pass/fail, and its current baseline. If no baseline exists, say so.
5. **Deliverables** — how many films, what runtimes, what ratios, what cutdowns, captions language.
6. **Brand mandatories** — logo rules, colours, fonts, legal lines, do-not-say list, existing visual bible or past approved work.
7. **Budget and credits** — Oriane credits available, Higgsfield/Seedance credits available, hard cap for this job.
8. **Deadline** — delivery date, and the date the client needs to see a first cut.

## What changes the work (and why you ask)
| Answer | Consequence |
|---|---|
| Paid + TikTok | hook must survive an ad disclosure label; safe zones tighter |
| Arabic primary | RTL overlay plan and Arabic typography from the first draft |
| No baseline KPI | the report must be framed as directional, not measured uplift |
| Credits under ~500 | no hero Seedance renders; Kling std drafts, one hero shot max |
| Existing brand bible | it overrides Maher's defaults on palette, type and grade |

## Output
Write `client.json` (schema: `team/shared/client.schema.json`) plus a one-paragraph `brief-summary.md` stating the objective, the constraint that will shape the work, and what is still unknown. Unknowns go in `open_questions`, never filled with plausible guesses.

## Refuse to start when
- There is no objective beyond "make content".
- There is no platform.
- There is no named approver.
State what is missing and offer the smallest useful version (e.g. one 15 s organic Reel to establish a baseline) rather than proceeding on assumptions.
