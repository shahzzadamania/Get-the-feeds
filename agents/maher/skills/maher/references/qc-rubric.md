# QC rubric — scoring generated or supplied footage

Ten categories, 1–10 each. Weighted total out of 100. The script `qc_score.py` computes it; this file defines the judgement.

| # | Category | Weight | 10 looks like | 1 looks like |
|---|---|---|---|---|
| 1 | Brief adherence | 15 | every element of the shot description is present and behaving | it is a different shot |
| 2 | Composition & framing | 10 | subject on the third, safe zones respected, clean edges | cropped head, subject under the UI column |
| 3 | Camera movement accuracy | 10 | the directed move, at the directed speed | a different move, or drift |
| 4 | Lighting & colour | 10 | matches the visual bible frame-for-frame | wrong temperature, blown highlights |
| 5 | Character / product consistency | 15 | same face, same label, same logo, across all frames | identity drift, morphing packaging |
| 6 | AI artefacts | 15 | nothing to find at 2× zoom | hands, text, physics, flicker |
| 7 | Motion & temporal coherence | 10 | continuous, weighted, no ghosting | strobing, warping, teleporting |
| 8 | Hook strength (first 1–3 s) | 5 | something is happening at 0.0 s | a settle, an empty frame |
| 9 | Pacing vs edit plan | 5 | hits the planned beats | dead air, rushed payoff |
| 10 | Audio quality & sync | 5 | dialogue clear, hits on frame | lip-sync off, clipped words, artefacts |

## Verdict thresholds
- **≥ 85 and no category under 6** → APPROVE.
- **60–84, or one category under 5** → REGENERATE (with a revised prompt) or FIX IN EDIT if the fix is editorial.
- **< 60, or any of: identity drift on a face, garbled on-screen text, extra limb, physics error that breaks the story** → REGENERATE. A defect in category 5 or 6 cannot be fixed in the edit.

## Notes format
Every defect gets: `start–end timecode | category | what you see | frame reference`.
Example: `00:03.4–00:04.1 | artefacts | grip hand fuses into the handle, two thumbs | f_034, f_038`

## Rules
- Sample at ≥10 fps. At 24 fps that is roughly every other frame; at 30 fps every third.
- Contact sheets first (one per 2 seconds of runtime), then zoom into frames where something looks wrong. Do not feed a model 300 full-resolution frames.
- Score the clip you were given, not the clip you hoped for.
- Track versions: every regeneration gets a new version number and the prompt diff that produced it.
