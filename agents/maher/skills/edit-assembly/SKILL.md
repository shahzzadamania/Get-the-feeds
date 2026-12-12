---
name: edit-assembly
description: "EDL, music cue sheet, SRT and overlay copy for the edit."
version: 1.0.0
author: Hermes Agent
license: MIT
metadata:
  hermes:
    tags: [edit, edl, srt, captions, postproduction, music]
---

# Edit assembly

Read `editing-grammar.md`, `sound-design.md` and `platform-specs.md`.

## Deliverables per film
1. **`edl.csv`** — the edit decision list.
   `clip,src_in,src_out,rec_in,rec_out,duration,transition,note`
   Record timecodes to 0.1 s. Every row corresponds to an approved (QC-passed) clip or an editorial element (title card, overlay, black, SFX hit).
2. **`music-cue-sheet.csv`** — `cue,title,artist,licence,source,bpm,in_point,out_point,notes`. Licence column never blank: `platform-library`, `cleared`, `commissioned`, or `pending` (and pending blocks delivery).
3. **`captions.srt`** — burned-in and upload versions, max 42 characters per line, 2 lines, 1.2–6 s per cue.
4. **`overlay-copy.md`** — every on-screen line with its in/out timecode, font, size, colour, position, and animation. Text goes in the edit, never in the generated frame.
5. **`grade-notes.md`** — the look, the LUT or reference frame, and the per-clip corrections needed to match the bible.

## Assembly procedure
1. Lay the approved clips in shot order on the EDL timeline; trim 0.3–0.5 s of settle off the head of each generated clip.
2. Cut on action; never on a motionless frame.
3. Place the music bed first, then cut picture to the grid (bar = 4 beats at the track's BPM).
4. Land SFX 2–4 frames before visual contact.
5. Burn captions inside the safe band; check on a 9:16 phone-sized preview.
6. Colour-match each clip to the bible reference frame; correct skin first.
7. Duck music 6–9 dB under speech; normalise to -14 LUFS, peak ≤ -1 dBTP.
8. Export master 1080×1920, 30 fps, H.264, 12–16 Mbps, AAC 192 kbps.

## Cut discipline for 15–30 s
- Fastest cutting in the first 3 s (0.6–1.2 s per shot), settle to 1.5–2.5 s, hold the payoff 2–4 s.
- One pattern interrupt every 3–5 s.
- Payoff at 60–75% of runtime; CTA in the last 2–4 s; loop the last frame to the first where possible.

## Rules
- No clip enters the timeline without a QC APPROVE or an explicit FIX IN EDIT verdict.
- No unlicensed music, ever — a `pending` licence blocks delivery.
- Captions must be human-checked in the target language; machine Arabic is not shippable.
- The EDL is the record. If it is not in the EDL, it is not in the film.
