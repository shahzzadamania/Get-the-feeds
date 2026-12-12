---
name: clip-qc
description: "Score generated clips frame by frame; approve or reject."
version: 1.0.0
author: Hermes Agent
license: MIT
metadata:
  hermes:
    tags: [qc, frames, ffmpeg, scoring, verdict]
---

# Clip QC — frame-level review

Read `qc-rubric.md` and `ai-failure-modes.md` before scoring.

## Pipeline
```bash
# 1. what is this file
python3 $HERMES_HOME/skills/maher/scripts/probe_media.py clip.mp4

# 2. cuts
python3 $HERMES_HOME/skills/maher/scripts/scene_detect.py clip.mp4 --threshold 0.3

# 3. frames at 10 fps minimum
python3 $HERMES_HOME/skills/maher/scripts/extract_frames.py clip.mp4 --fps 10 --out qc/frames/

# 4. contact sheets, 12 frames each, timestamps burned in
python3 $HERMES_HOME/skills/maher/scripts/contact_sheet.py qc/frames/ --per-sheet 12

# 5. audio for sync and artefacts
python3 $HERMES_HOME/skills/maher/scripts/extract_audio.py clip.mp4 --out qc/audio.wav

# 6. visual scoring pass (vision model)
bash $HERMES_HOME/skills/maher/scripts/vision_review.sh qc/frames/ qc/vision-notes.json

# 7. weighted score + verdict
python3 $HERMES_HOME/skills/maher/scripts/qc_score.py qc/vision-notes.json --brief handoff/shot-03.json
```

## Review order
1. **Contact sheets first.** One pass, whole clip, no zoom. Mark candidate defects by sheet cell.
2. **Zoom only where suspected.** Individual frames at full resolution, 2× crop on hands, labels, faces.
3. **Watch the first 3 s** as a viewer would. If nothing is happening at 0.0 s, the hook fails regardless of craft.
4. **Listen** to the audio track alone, then with picture.
5. **Compare against the visual bible** — the palette and lighting reference frame, not memory.

## What to write per clip (`qc/<clip>-v<n>.md`)
```
CLIP: shot-03-v2.mp4 | model: seedance_2_5 | 6.0 s | 720p | 9:16
SCORES: brief 8 · comp 7 · move 9 · light 8 · consistency 4 · artefacts 5 · motion 8 · hook 6 · pacing 7 · audio 7
WEIGHTED: 68.5 / 100 → REGENERATE

DEFECTS
00:03.4–00:04.1 | artefacts | right hand fuses into the handle, six fingers visible | f_034, f_038
00:05.6–00:06.0 | consistency | label text "AL MAR" becomes "AL WAR" | f_056

WHAT WORKS
The push-in holds speed and the light direction matches the bible.

REVISED PROMPT (v3)
<full new prompt with the change marked>

WHAT CHANGED AND WHY
Removed the hand-from-jar action (fingers are the failure); replaced with the jar already open and steam rising — same story beat, no precision hand interaction. Added "label text remains identical to @Image2" to the consistency line.
```
Then re-score the next version and keep a version log: `v1 61 REGENERATE → v2 68.5 REGENERATE → v3 88 APPROVE`, with the prompt diff that moved the number.

## Verdict rules
- Any defect in consistency (5) or artefacts (6) that is structural → REGENERATE, never "fix in edit".
- Framing, pacing, hook and CTA issues → FIX IN EDIT when the footage is otherwise clean.
- A clip that scores high but does not serve the shot's purpose is a REGENERATE on category 1, whatever the craft score.

## Honesty rules
- Score the clip you have, not the intent you had.
- If the vision pass is unavailable (no vision model, no Claude session), say so and deliver the contact sheets plus a manual score. Never invent a score.
- Note when a defect is a model limitation rather than a prompt error — it changes the fix.
