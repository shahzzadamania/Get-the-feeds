# Hero video: generation log, QC notes and rough cut

Status: **rough cut v1, not approved.** Silent, 1:1, 1080x1080, 26.96 s, 24 fps, h264.
File: `hero-video/hero_rough_cut_v1.mp4` · Individual clips: `hero-video/clips/` · Ffmpeg filter graph: `hero-video/ffmpeg-filter-graph.txt`

## What was generated
Maher's plan (`13-hero-video-maher-handoff.md`) was followed with these changes, all mine, not Maher's:
- One Kling 3.0 Omni generation per shot (3 s each, 1:1, std, silent) instead of two long clips, so one bad shot costs 3 credits to redo.
- Per-persona appearance lines added to each prompt, "only X appears in frame" added, and "all glass panels blank, no writing" added after the first test showed garbled text.
- Shot 9 is 5 s, to give the ticker room.
- Reference images: Natashh persona cut-outs (Nora, Maher, Sara, Adam, Ronnie, Aladdin). Shots 1, 4, 5, 7 were re-run with only the one relevant reference after the six-reference version made the wrong persona appear.

## Credits (cap: 700)
- Balance before: 2,754.66. Balance after the last render: 2,690.66. **Spent: 64 credits.**
- My own per-shot tally came to 49 (test shot 9 = 5, shot 9 re-run = 5, shots 1-8 = 24, re-runs of 1/4/5/7 = 12, shot 7 third attempt = 3). **About 15 credits are not explained by my arithmetic**, so a per-shot cost is likely higher than 1 credit per second on some clips. Not verified. Maher's ledger (`credit-ledger.json`) should be updated from the Higgsfield transactions list, not from this note.

## QC (my read, not Maher's)
Method: ffmpeg frames at 10 fps; I looked at 6 sampled frames per clip at 300 px, plus a 360 px sample of the final cut. **Not done:** zoomed frame-by-frame review, per-category 1-10 scores, audio check (the video is silent). Maher should run his own rubric before this is called approved.

| Shot | Final clip | Decision | Notes |
|---|---|---|---|
| 1 Scanning | shot1b | Approve | Nora matches the reference (dark bun, black coat, cream turtleneck) and is visible from 0 s. The first version showed Sara's look instead and Nora only at 2 s. |
| 2 Compiling | shot2 | Approve | Ronnie correct. Cards are cream notes, not video cards. |
| 3 Analysis | shot3 | Approve | Macro of the glass panel and film strip, no people. The purple strip is near the edge of the palette. |
| 4 What worked | shot4b | Fix in edit | Adam correct now. Tiny garbled text on the card thumbnails around 1.5-3.0 s. Fine at hero size, but blur or cover it before the final. |
| 5 Copywriting | shot5b | Approve | Sara correct. Small text-like marks on the side panel. |
| 6 Storyboard | shot6 | Approve | Maher arranging storyboard cards, matches the brief. |
| 7 Prompt edit | shot7c | Approve | Third attempt. First two had a stray finger and a violet bar across Maher's mouth. Minor: his two hands differ slightly in skin tone at about 0.5 s. |
| 8 Video + your OK | shot8 | Approve | A hand from the right presses the gold button, which is the intended human approval. Hand edges are soft. |
| 9 Posted | shot9 | Approve with notes | All six personas present and recognisable. They stand in one cluster, not two rows. Aladdin raises a hand at the end. |

## What is composited in the edit (not generated)
- Top-left step labels (1 Scanning ... 9 Posted).
- The **views ticker** over the blank gold display in shot 9, from about 24.0 s. It is a scripted count (1,200 rising to 63,000), **not real data**, and is captioned "Illustrative count". Do not present it as a live figure.
- 0.3 s crossfades between shots.

## Not done
- No music or sound (brief says silent).
- No export for the hero card's exact pixel size (about 564 x 560). The 1080 square scales down.
- No loop point: the video ends on shot 9 and does not blend back into shot 1.
- No mobile crop, no poster frame, no file-size optimisation (11.8 MB).

---

## v2: explainer supers (`hero-video/hero_cut_v2_supers.mp4`)
Same 26.96 s picture as v1, with on-screen supers added. Filter graph: `hero-video/ffmpeg-filter-graph-v2-supers.txt`. **All copy is a draft for you to approve.**

**Story structure:** problem -> four acts -> payoff. A tracker along the bottom (FIND / UNDERSTAND / CREATE / SHIP) highlights the current act.

| Act | Shot | Headline | Subline |
|---|---|---|---|
| Find | 1 | Stop guessing what to post. | Nora scans Instagram and TikTok. |
| Find | 2 | Every winner, in one place. | Ronnie sorts the videos worth studying. |
| Understand | 3 | Maher finds out why. | Hooks, pacing, shots and sound, frame by frame. |
| Understand | 4 | Adam picks the real winners. | Ranked against account size, not just raw views. |
| Create | 5 | Sara writes the hooks. | Copy built on the structure that already works. |
| Create | 6 | Maher storyboards it. | Every shot planned, second by second. |
| Create | 7 | You edit the prompt. | Change anything before a single frame is made. |
| Ship | 8 | Kling makes it. You approve. | Maher checks every frame first. |
| Ship | 9 | You post it. Watch it grow. | Nothing goes live without your yes. |
| Close | 9 (last 2 s) | Natashh. Your AI team. | Supervised by humans. |

**Choices to check:**
- Shot 9 says "You post it", not "posted", because the app only prepares and exports a week and never posts for the user. The ticker stays captioned "Illustrative count".
- Shot 2 credits Ronnie (the persona in that shot), but the product plan gives compiling to Nora. Pick one.
- "Ranked against account size, not just raw views" describes Maher's Pattern Report method from his brief. It has not been shown working on real Oriane data yet.
- No numbers or performance claims are in the supers.

**Known flaws:**
- Fonts are **Arial Bold stand-ins**. Space Grotesk and Instrument Sans are not installed on this machine, so the supers do not match the Natashh brand type yet.
- The shot 2 subline crosses Ronnie's hair, and Adam's shoes pass behind the tracker in shot 4.
- Supers are positioned for the 1080 square, not checked at the hero card's real size (about 564 px), where the 30 px sublines will be about 16 px.
- No contrast or accessibility check. No captions file. The video is silent, so the supers carry all the meaning.

---

## v3: intro scene (`hero-video/hero_cut_v3_intro.mp4`) - 12 Dec 2026

**Why:** the cut opened straight on "Stop guessing what to post" with no explanation of the concept or the team. v3 adds a title scene before it.

**What it is:** a 3.17 s scene on the dark Natashh canvas with the gold and purple glows. "NATASHH · YOUR AI TEAM", then "Meet your AI team.", then "Four agents turn what works into a week of videos you approve." The four agents appear one by one with a name and a role line:
Nora - Finds what works · Maher - Directs the video · Sara - Writes the hooks · Adam - Ranks the ideas.
It cross-fades (0.4 s) into the existing v2 cut, whose "Stop guessing what to post" opening and Find / Understand / Create / Ship acts are unchanged.

**Spec:** silent, 1:1, 1080 x 1080, 24 fps, h264, **29.71 s** (under the 30 s limit; v2 was 26.96 s), 12 MB. Built with no Kling credits: the scene is drawn from the idle agent portraits (`public/agents/`), so **no Higgsfield credits were spent**. Frames are rendered with Pillow and joined to v2 with ffmpeg `xfade`; reference script and background in `hero-video/intro-scene/`.

**Checked by eye:** eight sampled frames across the intro and the cross-fade, plus the final frame shrunk to the hero card's real size (564 px). At that size the names and roles are readable (roughly 20 px and 14 px).

**Known flaws and open choices:**
- **Short hold.** All four agents are on screen for only about one second before the cross-fade starts. The text is brief, but a first-time viewer may not finish it. Longer needs time cut from elsewhere because the 30 s limit leaves about 0.3 s spare.
- **Two openings in a row.** "Meet your AI team" is followed by "Stop guessing what to post". They do different jobs (concept, then problem) but you may prefer to drop one.
- **Role lines are short labels,** not job descriptions. "Finds what works" for Nora assumes she runs the Oriane search; her profile only got that skill and connection on 12 Dec and it has not been run.
- **Fonts are Arial Bold stand-ins,** as in v2, not Space Grotesk and Instrument Sans.
- The agents stand still; only fades and a short rise animate them. No lip movement or camera move.
- Not checked for contrast or accessibility. Still no captions file or loop blend.
