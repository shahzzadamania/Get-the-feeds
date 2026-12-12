---
name: creative-direction
description: "Treatment, shot list, storyboard and visual bible."
version: 1.0.0
author: Hermes Agent
license: MIT
metadata:
  hermes:
    tags: [treatment, shotlist, storyboard, visual-bible, preproduction]
---

# Creative direction

Turns a brief plus evidence into four artifacts. Load `film-grammar.md`, `lighting-colour.md`, `composition-vertical.md` while writing them.

## 1. Treatment (`treatment.md`, 250–400 words)
- **The idea in one sentence.** If it needs two, it is not an idea yet.
- **The emotional arc** — state at 0 s, turn at the midpoint, landing at the end.
- **Why it should work** — each claim tied to a Pattern Report finding or a platform rule, with confidence.
- **The risk** — the one thing most likely to fail, and the cheaper test that de-risks it.
- **What we are deliberately not doing** — the obvious version you rejected, and why.

## 2. Shot list (`shotlist.csv`)
Columns, in this order:
`shot_no,timecode_in,duration_s,shot_size,angle,lens_mm,camera_move,move_speed,subject_action,blocking,lighting_setup,colour_look,audio_sfx,vo_dialogue,overlay_text,transition_out,purpose,generation_notes`

Rules:
- Sum of durations equals the target runtime, to 0.1 s.
- Every row has a purpose in ≤6 words.
- One camera move per row. One action arc per row.
- Dialog in braces `{like this}` so it survives the Seedance handoff.
- If a shot cannot be generated reliably (hands, text, crowds), say so in `generation_notes` and give the alternative (insert, edit graphic, real plate).

## 3. Storyboard (`storyboard.md`)
One block per shot: frame description (what occupies which zone of the 9:16 frame), composition note (thirds/centre/negative space), and the safe-zone reminder for overlays. If an image tool is available, generate one reference still per shot — but the written block is the deliverable; a generated frame is a bonus, not a substitute.

## 4. Visual bible (`visual-bible.md`)
- **Palette** — 4–6 HEX values with roles (background, skin, product, accent, shadow tint).
- **Lighting** — the two setups used, with direction, quality, ratio, colour temperature.
- **Lens package** — 2–3 focal lengths and why; the look they produce.
- **Texture** — grain, halation, contrast, grade reference (one frame or film still per look).
- **Wardrobe / set / props** — specific, with colours.
- **Talent direction** — three behaviour notes, written as actions.
- **Typography** — family, weight, size at 1080 px width, colour, placement, animation.
- **Reference frames** — 3–5 images, each annotated with what to take from it (light? framing? palette? energy?).

## Rules
- The visual bible is the QC comparison point later. If it does not contain a HEX value and a lighting setup, QC has nothing to score against.
- No shot list rows for "B-roll" or "various". Name the shot.
- Direction is behaviour and geometry, never mood words.
- Reject your first idea once: write it, then write the version that solves the brief's real constraint.
