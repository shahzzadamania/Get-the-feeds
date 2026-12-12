# Hero video for the marketing landing page: brief for Maher + draft Kling 3.0 prompts

STATUS: Claude cannot reach Maher (he runs on Hermes). Part 1 is a message to paste into Hermes. Part 2 is a DRAFT prompt pack written by Claude so you are not blocked. It is not Maher's work and has not been generated, costed or QC'd. Maher should review and rewrite it in his own handoff format, then run his cost check before anything is sent.

## Part 1. Paste this to Maher

Maher, I need a hero video for the marketing landing page of the Natashh platform.

- Silent. Total under 30 seconds. Model: Kling 3.0 on Higgsfield. Hyper-real, in a modern motion-graphics product-demo style, like Higgsfield's own product ads.
- It must show the whole flow, in order: scanning social videos, compiling them, analysis, which videos performed well, copywriting, storyboarding, prompt generation, prompt editing, video generation, posting, and views growing on a live ticker.
- Camera goes from full view to angled macro zooms and back out. Change angle every shot.
- Include all the AI personas: Nora, Maher, Sara, Adam, Ronnie and Aladdin.
- A human approval moment must be visible (the product's promise is that humans supervise).
- Give me multiple shot prompts that fit Kling's per-generation length. Stay inside the 700 Higgsfield credit cap: quote the cost first, test cheap (std, sound off) before pro, and ask me before you spend.
- Text and numbers: plan them for the edit, not for the clip. Kling garbles text, so leave clean empty space for the overlays and the ticker.
- Use the Natashh agent portraits as image references so the personas look like our characters.
- Return the handoff as JSON plus a readable version, with your negative guidance, a continuity plan between generations, and what you would QC first.

## Part 2. What Kling 3.0 allows (read from Higgsfield's model list, today)
- Duration 3 to 15 seconds per generation, whole numbers. Aspect ratios 16:9, 9:16, 1:1.
- Quality mode std, pro or 4k. Sound can be turned off, which also lowers credits.
- "Kling 3.0 Omni" takes up to 7 reference images and a multi_prompt list of shots, each with a prompt and an integer duration. "Kling 3.0 Omni (Frames)" takes a start image and an optional end image, which is how one clip is chained into the next.
- Credit cost per clip: not checked. Maher must quote it first.
- Not known: the maximum number of shots in one multi_prompt. Five is used below; Maher should confirm.

## Part 3. Plan
Total 28 seconds = two generations of 14 seconds, each with its own multi_prompt shots. Slot with the same two generations if one test fails: Generation A can be re-run alone.

| Gen | Shot | Seconds | Story beat | Camera |
|---|---|---|---|---|
| A | 1 | 4 | Scanning | Wide crane, slow descent |
| A | 2 | 3 | Compiling | Angled medium, lateral truck |
| A | 3 | 4 | Analysis, winners glow | Angled extreme macro, push-in |
| A | 4 | 3 | Which videos performed best | Pull-back to wide, slight orbit |
| B | 5 | 3 | Copywriting | Macro dolly along the text |
| B | 6 | 3 | Storyboarding | High overhead, slow orbit |
| B | 7 | 3 | Prompt generation and editing | Angled macro, rack focus |
| B | 8 | 3 | Video generation and human approval | Medium close-up, push-in |
| B | 9 | 2 | Posting, views ticker, all personas | Pull-back to full wide |

Settings for both: model Kling 3.0 Omni with image references, sound off, 1:1 square (decided: the video sits in the hero card, about 564 x 560 px), mode std for tests then pro, duration 14.

## Part 4. Draft prompts (multi_prompt)

Framing: every shot is composed for a SQUARE 1:1 frame. Keep the main subject in the centre, stack elements vertically rather than spreading them wide, and leave a clear margin so the card's rounded corners crop nothing important.

Shared style line (repeat at the start of every shot so the look stays the same):
"Square 1:1 frame, subject centred. Hyper-real modern motion-graphics product demo, premium studio look. Dark charcoal glass environment, warm gold rim light, soft cream key light, tiny accents of violet only on active elements. Glossy glass UI panels floating in 3D space with no readable text, only abstract bars, dots and lines. Shallow depth of field, crisp reflections, smooth precise camera moves. No watermark."

Persona references (image_references): Image1 Nora, Image2 Maher, Image3 Sara, Image4 Adam, Image5 Ronnie, Image6 Aladdin. Image7 spare for the café dish still.

### Generation A (14 s)
1. (4s) "[Style line] Wide establishing shot. A vast dark glass studio. Hundreds of small vertical video cards of café and restaurant content drift in the air like a slow galaxy. Nora (Image1), a friendly 3D character, stands at a glowing console at the front. A thin band of light sweeps across the field and each card it touches gets a soft outline. Camera: slow crane moving down and forward from a high wide angle toward Nora."
2. (3s) "[Style line] Angled medium shot from slightly below. The outlined cards fly together and sort themselves into neat glowing rows, like a living grid. Maher (Image2) at the edge of the grid lifts one hand and the rows snap into place. Camera: smooth lateral truck to the right, a gentle 15 degree tilt."
3. (4s) "[Style line] Angled extreme macro, shallow depth of field. One video card fills the frame. A filmstrip of tiny frames unfolds out of it, thin bars of light rise beside it, and its rim turns warm gold while the cards behind it dim. Camera: slow push-in, then a small rack focus from the card edge to the glowing bars."
4. (3s) "[Style line] Pull back to a wide, slightly high angle with a slow orbit. The four brightest cards lift out of the grid and line up in a gold-lit row in the centre. Adam (Image4) stands beside them with a floating abstract bar chart, no text. The rest of the cards fade into the dark."

### Generation B (14 s)
Start frame: the last frame of Generation A (use Kling 3.0 Omni (Frames) with start_image if the two clips must join; otherwise a hard cut on a light flash).
5. (3s) "[Style line] Macro dolly. Sara (Image3) types on a floating glass keyboard. A document made of abstract text blocks writes itself line by line. The first block is highlighted gold as the hook. Camera: slow macro dolly along the lines, shallow depth of field, then a slight pull back to show Sara."
6. (3s) "[Style line] High overhead angle with a slow orbit. Maher (Image2) arranges six storyboard frames in a row on a glass table. Each frame shows a soft abstract scene of a plated dish, a hand, a table. Light travels from frame to frame as they lock into place."
7. (3s) "[Style line] Angled macro with a rack focus. A glass prompt panel made of abstract lines. A cursor edits one line, it rewrites itself, and the prompt glows. Camera: starts on the cursor, racks focus to the panel behind, then to the sending beam."
8. (3s) "[Style line] Medium close-up push-in. The prompt fires a beam into a glowing render cube. Vertical video frames assemble into a short clip of a café dish being plated. A human hand (no face needed) presses a glowing approval button, and a gold ring completes around it."
9. (2s) "[Style line] Pull back to a full wide shot. The finished video leaves the cube and lands on three small platform tiles. Above them, a very large empty glass counter display glows, left blank on purpose. Nora, Maher, Sara, Adam, Ronnie (Image5) and Aladdin (Image6) stand together in two tight rows of three so all six fit the square frame. Camera: smooth pull up and back to the widest framing."

Negative guidance (all shots): no readable text, no logos or brand marks, no extra fingers or limbs, no morphing faces, no warped hands, no flicker, no real people's likenesses, no watermark, no sound.

## Part 5. Things that cannot come from Kling (do in the edit)
- The views ticker. Generated digits are unreliable and cannot count up in real time. Composite a real counter in the edit (After Effects, Figma motion or the final site), placed over the blank glass display in shot 9 (in a square frame the display sits in the upper third), and let it start earlier at the platform tiles.
- All text on screen (platform names, persona names, headline). Overlay in the edit. Keep it clear of the bottom caption area if the clip is reused as a social cut.
- Product UI accuracy. Kling will not reproduce the real Natashh screens. For the real screens, record or animate the Figma frames and composite them in.

## Part 6. Checks Maher should run first (no real checks have been run)
1. Cost quote for both generations at std, sound off, before any send.
2. Identity: do the six personas stay recognisable across shots? Test shot 9 first, because it is the hardest.
3. Camera: do the macro moves stay smooth, or does the glass UI shimmer?
4. Artefacts: hands in shots 5 and 8, text-like squiggles on panels.
5. Continuity: does Generation B pick up the lighting and colour of Generation A?

## Open decisions (yours)
- Aspect ratio: DECIDED, 1:1 in the hero card (the slot is about 564 x 560 px in the Figma home page). The output resolution at standard quality is not confirmed; check that it is sharp when shown at 564 px wide, and ask Maher whether pro is worth the credits for the final.
- Which personas count as "all": this uses Nora, Maher, Sara, Adam, Ronnie and Aladdin. Rishi is left out as he was replaced by Maher in the hackathon plan.
- Whether to spend credits on a pro-quality final or ship the std version for the hackathon.
- Whether to build the ticker from real data later or keep it a scripted counter in the demo; do not present a scripted counter as live data.
