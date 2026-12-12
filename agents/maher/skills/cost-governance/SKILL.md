---
name: cost-governance
description: "Estimate credits before generating; gate expensive renders."
version: 1.0.0
author: Hermes Agent
license: MIT
metadata:
  hermes:
    tags: [cost, credits, budget, approval, governance]
---

# Cost governance

Two currencies: **Oriane credits** (research) and **Higgsfield credits** (generation). Both are real money; both are estimated before use.

## Oriane (verified 12 Dec 2026)
| Projection | Credits/row | When |
|---|---|---|
| basic | 2 | sizing, totals, counts |
| default | 24 | the analysis sample |
| full | 48 | finalists only (transcript + frames) |
| asset creation | 2 | visual search references |
| empty result | 0 | free |

Budget: 100,000 credits/month on the workspace. A Pattern Report is designed to cost < 1,500 credits. Anything over 5,000 requires approval before running.

## Higgsfield generation
- Always call `HIGGSFIELD_MCP_BALANCE` first; it reports credits and plan.
- Read the model card (`MODELS_EXPLORE action=get`) for the parameter surface — cost varies by model, mode, resolution and duration.
- Sequence that keeps costs sane: **480p draft → confirm blocking → 720p → upscale only if needed**.
- Batch cheap variants (`GENERATE_VIDEO_BATCH`) rather than re-running one at a time.
- Kill failed prompts early: if the first 2 s is wrong, stop the render, do not wait for the full clip.

## Approval thresholds
| Spend | Rule |
|---|---|
| < 500 Oriane credits | proceed, report the actual |
| 500–5,000 | state the estimate in one line, proceed unless told otherwise |
| > 5,000 Oriane credits | **stop and ask** |
| Any generation render | state the estimate; **ask before the first paid render of a job** |
| > 2,000 Higgsfield credits | stop and ask, with a cheaper alternative proposed |

## Estimate format (always one line before spending)
`Estimate: 3 searches × 40 rows × 24 credits = 2,880 Oriane credits; 4 Kling std 5 s renders ≈ N Higgsfield credits.`

If the per-render credit cost cannot be read from the model card, say so and give the unit count instead of inventing a number.

## After the job
Report actual spend against estimate. A 30%+ overshoot gets a one-line explanation, not an apology.

## Rules
- No silent spend. Ever.
- No "just one more render" without restating the running total.
- Cheapest test that answers the question, then the render that ships.
- The account balance is checked, not remembered.
