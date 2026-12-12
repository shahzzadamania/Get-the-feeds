# Seedance — current specs and prompt grammar (verified 12 Dec 2026)

Primary source: BytePlus ModelArk docs (create-video-generation-task API, video-generation tutorial, Seedance 2.0 and 2.5 prompt guides). Higgsfield model card cross-checked for the MCP parameter surface.

## Models in circulation
| Model | API ID (BytePlus) | Notes |
|---|---|---|
| Seedance 2.5 | dreamina-seedance-2-5 | current flagship, native audio |
| Seedance 2.5 flash | dreamina-seedance-2-5-flash | cheaper, 10 image refs instead of 30 |
| Seedance 2.0 | dreamina-seedance-2-0-260128 | previous series |
| Seedance 2.0 fast / mini | …-fast-260128 / …-mini-260615 | 720p ceiling |
| Seedance 1.0 pro | — | legacy, 2–12 s |

## Output limits
| Parameter | 2.5 series | 2.0 series |
|---|---|---|
| duration | 4–30 s integer, or -1 (auto) | 4–15 s, or -1 |
| resolution | 480p, 720p, 1080p, 4K | 480p, 720p, 1080p, 4K (fast/mini: 480/720 only) |
| ratio | 21:9, 16:9, 4:3, 1:1, 3:4, 9:16, adaptive | same |
| image refs (omni) | 30 (flash: 10) | 9 |
| video refs | 10 (flash: 5) | 3 |
| audio refs | up to 10 (Higgsfield surface) | 0–3 |

Modes: `t2v`, `omni_reference`, `video_edit`, `video_extension`. First-frame and first+last-frame image-to-video are separate modes and **cannot be mixed** with omni references in one call.

## Input constraints that bite
- **No real human faces** in reference images or videos on 2.0/2.5. Use the platform portrait-asset flow (digital character asset) instead. This is a hard product restriction, not a style preference.
- Images: jpeg/png/webp/bmp/tiff/gif (+heic/heif on 2.0+), ≤30 MB each, ≤64 MB request, ratio 0.4–2.5, 300–6000 px.
- Videos: mp4/mov, ≤200 MB, 24–60 fps, total duration ≤15 s (2.0) or ≤30 s (2.5).
- 480p on 2.5 is a **draft** mode: it exists to test blocking cheaply, and can be finalised later. Use it.

## Prompt grammar (official guidance, condensed)
One-sentence summary first: **subject + location + event + genre/style + camera movement.**
Then the timeline: either `0–3 s:` ranges or `Shot 1 (0–3s):` blocks. 2.5 honours whole-second timing.

Per-shot order that the model parses best:
1. camera movement or transition ("slow push-in from wide", "cut to…", "static")
2. subject action and expression, written observably, with body part + degree ("slowly raises the right hand")
3. spatial position / scene relationship
4. sound: dialogue in braces `{…}`, SFX, ambience, music
5. constraints at the end ("no subtitles", "no BGM", "no flicker")

Reference mapping syntax: `use the woman in @Image 1`, `use @Image 2 as the scene`, `follow the camera movement in @Video 1`, `use the timbre in @Audio 1`. Assign every reference a job — an unexplained reference confuses the model.

## Known model behaviour
- One camera move per shot. Two moves cancel or produce wobble (stated in BytePlus docs).
- Positive phrasing beats negation, except for subtitles/audio controls.
- Slow, continuous, small movements generate far better than sprints, jumps, fights.
- Native audio is generated with the picture; treat it as a scratch track until QC proves it.
- Prompt length beyond ~1,200 characters yields diminishing returns; the timeline does the heavy lifting.
