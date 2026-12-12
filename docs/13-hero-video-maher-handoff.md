# Natashh hero video — Maher handoff (Kling 3.0 Omni)

**Status:** awaiting Shahzzad's approval. Nothing uploaded, nothing rendered, zero credits spent.
**Total runtime:** 27s raw (9 shots x 3s) — under the 30s ceiling; the editor's 0.3–0.5s overlap handles land the cut at ~29s.
**Aspect ratio:** 1:1 (hero card slot in the Figma marketing home, ~564x560px). Flag if the hero is actually a wide banner.

## Cost — quoted before any spend

| Item | Model | Mode | Duration | Ratio | Sound | Credits |
|---|---|---|---|---|---|---|
| Test (shot 9, hardest) | Kling 3.0 Omni | std | 5s | 1:1 | off | **5** |
| Full pass, 9 shots | Kling 3.0 Omni | std | 3s each | 1:1 | off | **27** |
| Full pass, pro (if std is soft) | Kling 3.0 Omni | pro | 3s each | 1:1 | off | **40.5** |
| Worst case (test + full pro) | — | — | — | — | — | **45.5** |

Balance now: **2,754.66** credits (creator). Hackathon cap: 700. We sit at ~6.5%% of cap even in the worst case.
Unit costs were confirmed with `estimate_video_cost`. If the 6-portrait reference pack adds a surcharge I'll re-quote at upload time, before the first paid render.

## Model decision

Kling 3.0 Omni (`kling_o3_image_reference`) is the **only** Kling variant that takes image references, so it is the only one that can hold the six persona portraits. Base Kling v3.0 takes start/end frames but no references — it would drift off-character. Trade-off: Omni has no start-frame control, so continuity is carried by identity, not frame locks (see continuity plan).

## The 11 beats -> 9 shots

Two beats are deliberately merged so the whole flow fits under 30s at whole-second durations:
- prompt generation + prompt editing -> shot 7 (same panel, one action arc)
- posting + views ticker -> shot 9 (the ticker is an edit composite, never baked)

| # | Beat | Persona | Angle | Lens | Move | s |
|---|---|---|---|---|---|---|
| 1 | Scanning social videos | Nora (Image1) | High, crane down | 24mm | Slow crane down and forward | 3 |
| 2 | Compiling the videos | Ronnie (Image5) | Low, 15-degree tilt | 35mm | Smooth lateral truck right | 3 |
| 3 | Analysis | Maher (Image2) | Straight-on, slight push | 100mm | Slow push-in with rack focus | 3 |
| 4 | Which videos performed well | Adam (Image4) | High three-quarter, orbit | 50mm | Pull back while orbiting slowly | 3 |
| 5 | Copywriting | Sara (Image3) | Low three-quarter, dolly along | 85mm | Slow macro dolly, then slight pull back | 3 |
| 6 | Storyboarding | Maher (Image2) | Top-down, orbit | 35mm | Slow overhead orbit | 3 |
| 7 | Prompt generation + editing | Maher (Image2) | Low angled, rack focus | 100mm | Rack focus across three planes | 3 |
| 8 | Video generation + human approval | Maher (Image2) + human hand | Eye level, push-in | 50mm | Slow push-in | 3 |
| 9 | Posting + views ticker (all six personas) | Nora, Maher, Sara, Adam, Ronnie, Aladdin | High, pull up and back | 24mm | Pull up and back to widest framing | 3 |

## Persona references (Image1..Image6)

- **Image1** — Nora (strategy lead) → `nora-cutout.png` (fallback full-frame `nora.png`)
- **Image2** — Maher (AI film director) → `maher-cutout.png` (fallback full-frame `maher.png`)
- **Image3** — Sara (content & copy) → `sara-cutout.png` (fallback full-frame `sara.png`)
- **Image4** — Adam (performance) → `adam-cutout.png` (fallback full-frame `adam.png`)
- **Image5** — Ronnie (SEO & local) → `ronnie-cutout.png` (fallback full-frame `ronnie.png`)
- **Image6** — Aladdin (websites & views) → `aladdin-cutout.png` (fallback full-frame `aladdin.png`)

Cutouts (transparent background) are the primary reference; if identity drifts or edges artifact, fall back to the full-frame portraits.

## Shared style line (verbatim in every prompt)

> Square 1:1 frame, subject centred. Hyper-real modern motion-graphics product demo, premium studio look. Dark charcoal glass environment, warm gold rim light, soft cream key light, violet accents only on active elements. Glossy glass UI panels floating in 3D space, no readable text, only abstract bars, dots and lines. Shallow depth of field, crisp reflections, smooth precise camera moves, film grain, no watermark.

## Shot prompts

### Shot 1 — Scanning social videos (3s, Nora (Image1))

**Angle/lens/move:** High, crane down · 24mm · Slow crane down and forward  |  **Light:** Cream key screen-left, gold rim behind-top-right, violet only on the swept band  |  **Blocking:** Nora stands at a glowing console in the foreground, one hand raised; video cards drift behind her in depth.

```text
Square 1:1 frame, subject centred. Hyper-real modern motion-graphics product demo, premium studio look. Dark charcoal glass environment, warm gold rim light, soft cream key light, violet accents only on active elements. Glossy glass UI panels floating in 3D space, no readable text, only abstract bars, dots and lines. Shallow depth of field, crisp reflections, smooth precise camera moves, film grain, no watermark. Wide establishing shot, high crane descending slowly. A vast dark glass studio; hundreds of small vertical video cards drift in the air like a slow galaxy. Nora (Image1), a friendly stylised 3D character, stands at a glowing console in the foreground, one hand raised. A thin band of warm gold light sweeps across the field and each card it touches gains a soft cream outline. Camera: slow crane down and forward from a high wide angle toward Nora. Single continuous shot.
```

Continuity in: cold open — establishes the world, palette and Nora's identity  →  out: Nora at console, cream-outlined cards in flight (carries into shot 2)

### Shot 2 — Compiling the videos (3s, Ronnie (Image5))

**Angle/lens/move:** Low, 15-degree tilt · 35mm · Smooth lateral truck right  |  **Light:** Cream key screen-left, gold rim top-right, violet pins on the grid  |  **Blocking:** Ronnie stands at the grid's edge screen-right, lifts one hand, and the rows lock as he gestures.

```text
Square 1:1 frame, subject centred. Hyper-real modern motion-graphics product demo, premium studio look. Dark charcoal glass environment, warm gold rim light, soft cream key light, violet accents only on active elements. Glossy glass UI panels floating in 3D space, no readable text, only abstract bars, dots and lines. Shallow depth of field, crisp reflections, smooth precise camera moves, film grain, no watermark. Low angled medium shot, smooth lateral truck to the right. The outlined video cards fly together and sort themselves into neat glowing rows, a living grid. Ronnie (Image5), a stylised 3D character, stands at the grid's edge and lifts one hand; small violet location pins snap onto the rows and the grid locks into place. Camera: smooth lateral truck right with a gentle 15-degree tilt. Single continuous shot.
```

Continuity in: the cream-outlined cards from shot 1 fly in and sort  →  out: locked glowing grid with violet pins (carries into shot 3)

### Shot 3 — Analysis (3s, Maher (Image2))

**Angle/lens/move:** Straight-on, slight push · 100mm · Slow push-in with rack focus  |  **Light:** Gold rim on the active card, cards behind dim to dark  |  **Blocking:** No character in frame — pure macro on one card; Maher is implied off-screen (his analysis).

```text
Square 1:1 frame, subject centred. Hyper-real modern motion-graphics product demo, premium studio look. Dark charcoal glass environment, warm gold rim light, soft cream key light, violet accents only on active elements. Glossy glass UI panels floating in 3D space, no readable text, only abstract bars, dots and lines. Shallow depth of field, crisp reflections, smooth precise camera moves, film grain, no watermark. Extreme macro, shallow depth of field, slow push-in. One video card fills the frame; a filmstrip of tiny abstract frames unfolds out of it, thin gold bars of light rise beside it, and its rim turns warm gold while the cards behind dim into darkness. Camera: slow push-in with a small rack focus from the card edge to the rising gold bars. Single continuous shot.
```

Continuity in: the grid from shot 2; one card pulls forward into frame  →  out: one gold-rimmed card with rising bars (carries into shot 4)

### Shot 4 — Which videos performed well (3s, Adam (Image4))

**Angle/lens/move:** High three-quarter, orbit · 50mm · Pull back while orbiting slowly  |  **Light:** Gold-lit row of winning cards, rest of grid fades to dark  |  **Blocking:** Adam stands beside the lifted row of cards, gesturing at a floating abstract bar chart.

```text
Square 1:1 frame, subject centred. Hyper-real modern motion-graphics product demo, premium studio look. Dark charcoal glass environment, warm gold rim light, soft cream key light, violet accents only on active elements. Glossy glass UI panels floating in 3D space, no readable text, only abstract bars, dots and lines. Shallow depth of field, crisp reflections, smooth precise camera moves, film grain, no watermark. Pull back to a wide, slightly high angle with a slow orbit. The four brightest cards lift out of the grid and line up in a gold-lit row in the centre. Adam (Image4), a stylised 3D character, stands beside them, gesturing at a floating abstract bar chart of gold bars, no text. The remaining cards fade into the dark. Camera: pull back while orbiting slowly. Single continuous shot.
```

Continuity in: the gold-rimmed card from shot 3 is the first of the four winners  →  out: four gold cards in a row, Adam beside them (carries into shot 5)

### Shot 5 — Copywriting (3s, Sara (Image3))

**Angle/lens/move:** Low three-quarter, dolly along · 85mm · Slow macro dolly, then slight pull back  |  **Light:** Cream key on the document, first text block highlighted warm gold  |  **Blocking:** Sara types on a floating glass keyboard, screen-right; the document writes itself line by line.

```text
Square 1:1 frame, subject centred. Hyper-real modern motion-graphics product demo, premium studio look. Dark charcoal glass environment, warm gold rim light, soft cream key light, violet accents only on active elements. Glossy glass UI panels floating in 3D space, no readable text, only abstract bars, dots and lines. Shallow depth of field, crisp reflections, smooth precise camera moves, film grain, no watermark. Macro dolly along a glass surface, shallow depth of field. Sara (Image3), a stylised 3D character, types on a floating glass keyboard; a document of abstract text blocks writes itself line by line, the first block highlighted warm gold as the hook. Camera: slow macro dolly along the lines, then a slight pull back to reveal Sara. Single continuous shot.
```

Continuity in: gold accent from shot 4 carries onto the highlighted hook block  →  out: Sara typing, gold hook block (carries into shot 6)

### Shot 6 — Storyboarding (3s, Maher (Image2))

**Angle/lens/move:** Top-down, orbit · 35mm · Slow overhead orbit  |  **Light:** Soft top cream, gold edge light; gold travels frame to frame  |  **Blocking:** Maher stands at the top of the glass table, arranging six storyboard frames into a row.

```text
Square 1:1 frame, subject centred. Hyper-real modern motion-graphics product demo, premium studio look. Dark charcoal glass environment, warm gold rim light, soft cream key light, violet accents only on active elements. Glossy glass UI panels floating in 3D space, no readable text, only abstract bars, dots and lines. Shallow depth of field, crisp reflections, smooth precise camera moves, film grain, no watermark. High overhead angle, slow orbit. Maher (Image2), a stylised 3D character, arranges six storyboard frames in a row on a glass table; each frame holds a soft abstract scene of a plated dish, a hand, a table. Warm gold light travels from frame to frame as they lock into place. Camera: slow overhead orbit. Single continuous shot.
```

Continuity in: gold accent carries from shot 5; Maher's identity from shot 3  →  out: six locked storyboard frames (carries into shot 7)

### Shot 7 — Prompt generation + editing (3s, Maher (Image2))

**Angle/lens/move:** Low angled, rack focus · 100mm · Rack focus across three planes  |  **Light:** Violet on the cursor and edited line, gold on the sending beam  |  **Blocking:** Maher stands beside the panel, one hand directing the cursor; the beam leaves screen-right.

```text
Square 1:1 frame, subject centred. Hyper-real modern motion-graphics product demo, premium studio look. Dark charcoal glass environment, warm gold rim light, soft cream key light, violet accents only on active elements. Glossy glass UI panels floating in 3D space, no readable text, only abstract bars, dots and lines. Shallow depth of field, crisp reflections, smooth precise camera moves, film grain, no watermark. Angled macro with a rack focus. A glass prompt panel made of abstract lines; a cursor edits one line, the line rewrites itself and glows violet. Maher (Image2) stands beside the panel, one hand directing the cursor. Camera: starts on the cursor, racks focus to the panel behind, then to a beam of light leaving the panel. Single continuous shot.
```

Continuity in: the six storyboard frames from shot 6 sit above the prompt panel  →  out: violet cursor line + leaving beam (carries into shot 8)

### Shot 8 — Video generation + human approval (3s, Maher (Image2) + human hand)

**Angle/lens/move:** Eye level, push-in · 50mm · Slow push-in  |  **Light:** Violet beam into the cube, gold ring around the approval button  |  **Blocking:** Render cube centre; Maher watches screen-left; a human hand enters from screen-right and presses the button.

```text
Square 1:1 frame, subject centred. Hyper-real modern motion-graphics product demo, premium studio look. Dark charcoal glass environment, warm gold rim light, soft cream key light, violet accents only on active elements. Glossy glass UI panels floating in 3D space, no readable text, only abstract bars, dots and lines. Shallow depth of field, crisp reflections, smooth precise camera moves, film grain, no watermark. Medium close-up, slow push-in. The violet beam fires into a glowing glass render cube; vertical video frames assemble inside into a short clip of a café dish being plated. A human hand enters frame and presses a glowing gold approval button; a gold ring completes around the button. Maher (Image2) watches from the side. Camera: slow push-in. Single continuous shot.
```

Continuity in: the leaving beam from shot 7 becomes the firing beam here  →  out: gold ring on the approval button (the human-supervision promise, carries into shot 9)

### Shot 9 — Posting + views ticker (all six personas) (3s, Nora, Maher, Sara, Adam, Ronnie, Aladdin)

**Angle/lens/move:** High, pull up and back · 24mm · Pull up and back to widest framing  |  **Light:** Cream key, gold rim, blank glass display left empty for the ticker overlay  |  **Blocking:** All six characters in two tight rows of three; Aladdin gestures toward the empty display.

```text
Square 1:1 frame, subject centred. Hyper-real modern motion-graphics product demo, premium studio look. Dark charcoal glass environment, warm gold rim light, soft cream key light, violet accents only on active elements. Glossy glass UI panels floating in 3D space, no readable text, only abstract bars, dots and lines. Shallow depth of field, crisp reflections, smooth precise camera moves, film grain, no watermark. Pull back to a full wide shot. The finished video leaves the cube and lands on three small platform tiles; above them a large empty glass display glows, left blank on purpose. All six characters — Nora (Image1), Maher (Image2), Sara (Image3), Adam (Image4), Ronnie (Image5), Aladdin (Image6) — stand together in two tight rows of three. Aladdin gestures toward the empty display. Camera: smooth pull up and back to the widest framing. Single continuous shot.
```

Continuity in: the approved video from shot 8; all six reference identities converge  →  out: six characters + empty glass display (ticker composited here in the edit)

## Global negative guidance (every render)

- no readable text, letters, numbers, logos or brand marks anywhere
- no on-screen captions or subtitles
- no watermark
- no sound (silent render)
- no extra fingers, no fused or warped hands — keep hands slow and single-action
- no morphing faces, no identity drift between shots
- no flicker, no strobing, steady exposure
- no real human likeness — the only human presence is one disembodied hand in shot 8
- no crowds — backgrounds stay dark and empty
- no baked UI text — panels are abstract bars, dots and lines only
- one camera move per shot only
- single continuous shot, no cuts invented inside the clip
- glass UI must not shimmer or crawl — smooth motion only

## Continuity plan

- **Model constraint:** Omni has no start/end-frame control, so there is no frame-exact chaining. Continuity rides on identity instead.
- **Carriers:** the same 6 references every shot; the verbatim style line; fixed palette (charcoal/ink glass, gold rim, cream key, violet signal); fixed key direction (cream screen-left, gold behind-top-right); same wardrobe as each portrait; edit-side match cuts with 0.3–0.5s handles.
- **Chain:** 1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 7 -> 8 -> 9.
- **Alternative (not recommended):** `kling_o3_flf` gives frame-exact start/end chaining but drops the reference role, contradicting the persona-portrait brief.

## QC order (what I check first)

1. Shot 9 (all six personas) — test this first: group-shot mush, identity drift, six distinct characters in one square frame.
2. Shot 8 (human hand + approval button) — hand morphing and button-press precision.
3. Shots 5 & 7 (Sara typing, cursor editing) — hands + text-squiggle risk on glass panels.
4. Identity drift across shots 1->9 — does Nora stay Nora, Maher stay Maher.
5. Glass UI shimmer / flicker on every macro shot.
6. Lighting/colour grade match across the 9 clips.

## What the edit must add (Kling cannot)

- **views_ticker:** composite a real counter over the blank glass display in shot 9 — Kling cannot render counting digits; if live data, use real analytics, never present a scripted counter as live.
- **on_screen_text:** platform names, persona names, headline, beat labels — all in the edit, clear of the bottom caption zone.
- **product_ui:** if real Natashh screens are needed, composite the Figma frames; Kling will not reproduce them.
- **sound:** silent; no music bed in this job.

## Approval I need before spending

1. OK to upload the 6 persona portraits to the native Higgsfield account (free, no credits).
2. OK to run the **test** — shot 9, Kling 3.0 Omni, std, 5s, sound off, 1:1, **5 credits**.
3. Confirm **1:1** ratio (vs a wide hero banner).
4. Confirm **std vs pro** for the final full pass (pro is 1.5x).