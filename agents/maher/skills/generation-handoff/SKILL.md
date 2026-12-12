---
name: generation-handoff
description: "Turn shots into Seedance or Kling generation prompts."
version: 1.0.0
author: Hermes Agent
license: MIT
metadata:
  hermes:
    tags: [seedance, kling, higgsfield, prompts, handoff]
---

# Generation handoff

Read `seedance-specs.md`, `kling-specs.md`, `higgsfield-models.md` and `ai-failure-modes.md` before writing prompts.

## Step 1 — route the shot to a model
| Shot type | Model | Settings |
|---|---|---|
| Hook variant, volume, test | `kling3_0` | std, 5 s, sound off |
| Blocking check | `seedance_2_5` | 480p draft, 4–6 s |
| Hero / product fidelity | `seedance_2_5` | 720p–1080p, omni_reference, 5–10 s |
| Exact start and end frames | `kling3_0` (start+end image) or Seedance first/last | as directed |
| Dialogue | `seedance_2_5` | native audio on, ≤8 s per line |

State the choice and the credit estimate before generating. Never default to `auto`.

## Step 2 — build the reference pack
Per project: `refs/characters/`, `refs/product/` (front, 3/4, back, macro label), `refs/environment/`, `refs/style/`.
Name them in the prompt by role: `@Image1 is the same woman throughout`, `@Image2 is the packaging front`.
**No real human faces as references** — Seedance 2.0/2.5 reject them; use the platform portrait-asset route or a licensed model. Kling allows start/end frames but the same consent rule applies.

## Step 3 — write the prompt (Seedance grammar)
```
<one-sentence summary: subject + location + event + style + camera>
[Shot 1 0–3s]: <camera move>, <observable action with body part and degree>, <spatial relation>, <light and texture>. Audio: <sfx / dialogue {in braces} / ambience>.
[Shot 2 3–7s]: …
Consistency: <face, label, wardrobe, light direction> remain identical throughout.
Constraints: no subtitles, no on-screen text, no BGM, steady exposure, no flicker.
```
- One camera move per shot. One action arc per shot. Slow, continuous, observable action.
- Timecodes only when the model supports them (Seedance 2.5 does; Kling does not reliably).
- For Kling: one scene, one move, a paragraph of visual description, then chain in the edit.

## Step 4 — chaining rules for sequences longer than one generation
- Cap Seedance at 8 s for complex action even though 30 s is allowed; cap Kling at 5–8 s.
- Anchor continuity: use the last frame of clip N as `start_image` of clip N+1, or repeat the visual bible line verbatim.
- Overlap 0.3–0.5 s of action so the editor has handles.
- Keep the same seed where supported (Seedance accepts `seed`).
- Write the chain map: `clip 1 → clip 2 → clip 3` with the matching frame named.

## Step 5 — output (`handoff/<project>/shot-##.json` + `.md`)
```json
{
  "shot_no": 3, "version": 1, "model": "seedance_2_5", "mode": "omni_reference",
  "duration_s": 6, "aspect_ratio": "9:16", "resolution": "720p", "seed": 4211,
  "references": [{"role": "image_references", "file": "refs/characters/lead_01.jpg", "purpose": "identity"}],
  "prompt": "…", "audio_instruction": "no BGM; diegetic sizzle; dialogue {…}",
  "negative": ["no subtitles", "no on-screen text", "no flicker", "no extra fingers"],
  "continuity_in": "clip_02_lastframe.png", "continuity_out": "expected: hand on jar",
  "estimated_credits": 40, "qc_ref": "qc/shot-03-v1.md"
}
```
The `.md` twin is the human version: same content as readable prose, for the client or the editor.

## Step 6 — execute (only with explicit approval)
Generation runs through the **native Higgsfield MCP** (`https://mcp.higgsfield.ai/mcp`, OAuth). Composio's `higgsfield_mcp` toolkit points at a *different, empty* account — fallback only.

```
balance                         -> credits and plan before anything
models_explore action=get       -> confirm params for the chosen model
estimate_video_cost             -> exact credit cost for the proposed render
media_upload / media_import_url -> reference pack into the account
generate_video                  -> submit ONE render
job_status / jobs_wait          -> poll
show_generation_by_ids          -> retrieve the output
```

**Hard gate.** State model, duration, resolution, ratio and estimated credits, then wait for the owner's explicit approval for that specific render. No batch, no "while I'm here", no retry without a fresh approval.

**Test policy.** Tests use **Kling 3.0 std, 5 s, sound off** — one render. **Seedance is never used for a test**; it is reserved for approved hero shots.

## Rules
- Every prompt names the subject's persistent traits, not just the action.
- No text generation in frame; overlay copy belongs to `edit-assembly`.
- Avoid hands doing precision work; direct around the failure instead of hoping.
- State the estimate, then wait for approval above the threshold (see `cost-governance`).
