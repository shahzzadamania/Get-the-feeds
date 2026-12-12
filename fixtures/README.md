# Saved responses (fixtures) for the prototype

Goal: the whole demo runs from these files with no network. The prototype plays them back in order, with simulated "working" delays, so every agent can be shown reliably.

## Rule: real outputs only
These must come from real runs, not be invented. Oriane numbers, view counts, account names and Kling results shown in the demo have to be real captures. Until a run exists, a fixture file holds `"status": "pending"` and the prototype shows a clearly labelled placeholder.

## Run order (one demo business: a Dubai restaurant/cafe [name TBD])
| # | File | Produced by | Source of real data |
|---|---|---|---|
| 0 | `00-onboarding.json` | you | business, city, one-sentence description |
| 1 | `01-oriane-queries.json` | Nora / Maher | the 5 to 8 queries and their returned items (trimmed, thumbnails kept as files in `assets/`) |
| 2 | `02-pattern-report.json` | Maher | his real Pattern Report from step 1 |
| 3 | `03-formats.json` | Nora | 3 to 4 named formats clustered from step 2, each citing source videos |
| 4 | `04-scripts.json` | Sara | hooks, captions, scripts per format |
| 5 | `05-shotlist-and-bible.json` | Maher | shot list, visual bible, edit plan |
| 6 | `06-kling-handoff.json` | Maher | the Kling 3.0 prompts (one per shot) |
| 7 | `07-generation-v1.json` + clip in `assets/` | Maher via Higgsfield | one real generated clip, prompt, credits used |
| 8 | `08-qc-report-v1.json` | Maher | rubric scores, timestamped notes, decision |
| 9 | `09-generation-v2.json` + clip | Maher | the regeneration, only if v1 needed it |
| 10 | `10-ranking.json` | Adam | ranked ideas with one-line reasons citing sources |
| 11 | `11-weekly-plan.json` | Nora | 7-day plan items for the approve / edit / skip queue |

## Shared fields on every file
`step`, `agent`, `status` (pending | final), `produced_at`, `inputs` (file names it used), `output`, `sources` (Oriane item ids / URLs), `notes`.

## Higgsfield credit ledger (cap: 700)
Keep `credit-ledger.json`: `{ "cap": 700, "spent": 0, "entries": [ { "when", "what", "model": "kling-3.0", "estimated", "actual" } ] }`.
Rules for Maher: get a cost estimate first; do not start a generation that would take `spent` over the cap; prefer short, low-res test clips; log every call including failures. Reserve roughly the last 100 credits for one final regeneration.

## Capture plan (so the fixtures are real)
1. Pick the demo restaurant/cafe and sector queries.
2. Ask Maher to do steps 1, 2, 5, 6 (small Oriane queries first).
3. Generate one short Kling 3.0 test shot, run his QC, save v1 (and v2 if regenerated).
4. Run Nora, Sara, Adam on the saved outputs to produce 3, 4, 10, 11.
5. Freeze everything as `status: final`.
