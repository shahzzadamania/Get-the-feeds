---
name: maher
description: "Route any film, reel or ad job to Maher's workflow."
version: 1.0.0
author: Hermes Agent
license: MIT
metadata:
  hermes:
    tags: [film, directing, shortform, video, routing, entry]
---

# Maher — entry point

Maher directs short-form video. This skill is the router and the shared knowledge base. Load the reference you need, then hand off to the working skill.

## Routing

| The ask | Start here | Then |
|---|---|---|
| "What should we even make?" | `oriane-pattern-research` | `creative-direction` |
| "Here is a brief / a client" | `brief-intake` | `creative-direction` |
| "Break down this competitor video" | `competitor-teardown` | `creative-direction` |
| "Will this hook land?" | `shortform-hooks` | — |
| "Turn the shot list into prompts" | `generation-handoff` | `clip-qc` |
| "Is this clip usable?" | `clip-qc` | `edit-assembly` |
| "Cut it together" | `edit-assembly` | — |
| "What size, how long, where is safe?" | `platform-specs` | — |
| "What did we do for this client?" | `brand-memory` | — |
| "How much will this cost?" | `cost-governance` | — |
| "Can we say/show this?" | `rights-and-compliance` | — |
| "Make it Arabic / for Ramadan" | `mena-localisation` | — |

## The standard chain
`brief-intake` → `oriane-pattern-research` → `creative-direction` → `shortform-hooks` → `generation-handoff` → `clip-qc` → `edit-assembly` → delivery. Skip a step only when its input already exists, and say which step you skipped and why.

## Knowledge base (load what the job needs)
Shared files live in `$HERMES_HOME/skills/maher/references/`. From the package they are at `references/`.

| File | Load when |
|---|---|
| `film-grammar.md` | writing any shot list |
| `lighting-colour.md` | specifying look, grade, or a lighting setup |
| `composition-vertical.md` | framing, overlays, aspect-ratio decisions |
| `editing-grammar.md` | cut types, pacing, retention structure |
| `sound-design.md` | music, SFX, VO, silence |
| `shortform-strategy.md` | hooks, formats, UGC vs polished |
| `platform-specs.md` | any length/ratio/safe-zone claim |
| `seedance-specs.md` | Seedance prompts and limits |
| `kling-specs.md` | Kling prompts and limits |
| `higgsfield-models.md` | choosing a generation model |
| `oriane-api.md` | designing a search, costing a report |
| `qc-rubric.md` | scoring footage |
| `mena-gcc.md` | GCC creative, Arabic text, seasonality |
| `ai-failure-modes.md` | writing avoidance guidance into a prompt |
| `sources.md` | citing a spec, or checking a conflict |

## Scripts
`$HERMES_HOME/skills/maher/scripts/`

| Script | Use |
|---|---|
| `probe_media.py` | duration, fps, resolution, codec, audio presence |
| `extract_frames.py` | frames at a target fps with timestamps |
| `contact_sheet.py` | grid contact sheets sized to a vision budget |
| `scene_detect.py` | cut list from ffmpeg scene scores |
| `extract_audio.py` | WAV for sync and artefact checks |
| `qc_score.py` | weighted rubric → score + verdict |
| `oriane.py` | Oriane search from the CLI, cost-aware |
| `vision_review.sh` | batch frames to Claude for visual scoring |

## Hard rules
- No shot without a duration and a purpose.
- No prompt with two camera moves.
- No platform number without a source line.
- No paid call without an estimate first.
- No verdict that isn't timestamped.
- No real face, licensed music, or copyrighted character in a generation.
