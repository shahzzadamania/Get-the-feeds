---
name: competitor-teardown
description: "Reverse-engineer one competitor video into a shot list."
version: 1.0.0
author: Hermes Agent
license: MIT
metadata:
  hermes:
    tags: [competitor, teardown, shotlist, analysis]
---

# Competitor teardown

## When to use
A single video needs to be understood shot by shot — a competitor's best performer, a reference the client sent, or one of Maher's own clips being diagnosed.

## Procedure
1. **Acquire the file.** Local path, or Oriane `full` projection for the video's metadata plus its frame URLs and transcript chunks. Never scrape a platform directly.
2. **Probe it.** `python3 scripts/probe_media.py <file>` → duration, fps, resolution, audio.
3. **Cut list.** `python3 scripts/scene_detect.py <file> --threshold 0.3` → candidate cuts. Confirm by eye on the contact sheet; scene detection over-cuts on fast motion.
4. **Frames.** `python3 scripts/extract_frames.py <file> --fps 2` for structure, `--fps 10` around suspected cuts.
5. **Sheets.** `python3 scripts/contact_sheet.py <frames_dir> --per-sheet 12` — one sheet per 6 s of runtime.
6. **Read it** (vision, via `vision_review.sh` or by inspection) and fill the shot table.
7. **Transcribe** if no transcript exists: `extract_audio.py` then transcribe; note on-screen text separately.

## Output — reverse shot list (`teardown-<handle>.md`)
| # | In | Dur | Size | Angle | Move | What happens | Overlay | Audio | Purpose |
|---|---|---|---|---|---|---|---|---|---|

Then:
- **Hook analysis** — what is on screen and said at 0.0–3.0 s; hook type from `shortform-strategy.md`.
- **Structure** — the beat map with timecodes.
- **Craft notes** — lens feel, lighting, palette, grade, text style, sound design.
- **What is doing the work** — the 2–3 choices that plausibly drive the performance, with confidence.
- **What we would not copy** — the parts that are brand-specific, trend-dependent, or a rights risk.

## Rules
- A teardown is evidence, not a template. Never reproduce the concept beat for beat; extract the mechanism.
- Timestamps to 0.1 s. "Around 3 seconds" is not a teardown.
- If the video has no transcript (under 5K views), say the spoken layer is unavailable rather than inferring dialogue from the visuals.
- Respect the window: a 90-day-old video is a trend; a two-year-old one is a classic. Label which.
