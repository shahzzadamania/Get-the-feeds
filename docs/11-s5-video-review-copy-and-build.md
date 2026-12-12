# S5 Video review and QC (Maher): copy and build notes

Figma: section "Hackathon app · Screens -Claude" (13648:7585), fifth row, left to right. Natashh Dark, 1440 wide. Layout from the Frame.io / Vimeo player-with-notes references and the Arcade / Magnific "cost on the Regenerate button" references in 02-mobbin-research.md.

HONESTY: no Kling clip exists yet. The "video" in every frame is a still from Natashh's Saffron Kitchen sample (a shawarma plate, not the café dish in the example prompt), with a play triangle, and each header chip says "Example text and frame". The scores, notes and "what changed" lines are examples I wrote; they are not a real Maher QC. Kling's credit cost per clip is unchecked, so cost is "[N]".

## Frames, left to right
| # | Frame | Id | Journey moment |
|---|---|---|---|
| 1 | Ready to send | 13667:17847 | Prompt for Kling 3.0, cost check, Send to Kling / Edit the prompt |
| 2 | Generating v1 | 13667:17920 | Progress bar, prompt shown, Cancel |
| 3 | Review of v1 | 13667:17987 | Player with note markers, 7 scores, 3 timestamped notes, verdict "Regenerate" |
| 4 | Revised prompt | 13667:18123 | "What changed in the prompt" (added/removed), v2 prompt, cost check, Regenerate as v2 |
| 5 | Generating v2 | 13667:18210 | v1 kept for comparison |
| 6 | Compare v1 and v2 | 13667:18280 | Side by side, key scores, verdict "Approve v2" |
| 7 | Approved | 13667:18380 | Banner, notes kept, See your week (to S6) |
| 8 | Kling did not return a clip | 13667:18482 | Failure banner, Try again / Continue without the clip, cost of retrying |
| 9 | Credit limit reached | 13667:18565 | 700 / 700; Regenerate disabled; Fix in edit / Approve anyway |

## Copy (draft)
- Overline "VIDEO REVIEW"; title "Shot 3 · Overhead sauce pour"
- Ready: "Maher wrote the prompt. Nothing is sent to Kling until you approve." / "This test clip uses about [N] of your 700 credits. You would have about [N] left for one regeneration." / Send to Kling, Edit the prompt
- Review: "Maher watched the clip frame by frame. Here is what he found." / "Good start, but the steam fails" / scores: Matches the shot list, Framing and safe zones, Camera movement, Light and colour, Same dish across frames, AI artefacts (steam, hands), Hook in the first 3 seconds / notes "00:03.4–00:04.1 Problem: The steam disappears between frames, so the dish looks flat." etc. / "MAHER SAYS · Regenerate: The steam is the main fault and a new prompt should fix it. Maher would change the prompt, not the shot list." / Regenerate · about [N] credits, Approve anyway, Fix in edit
- Revised: "Maher rewrote the prompt. Check what changed before you spend credits." / Added / Removed lines / "This regeneration uses about [N] credits. You would have about [N] of 700 left. After this there is room for [N] more." / Regenerate as v2 · about [N] credits, Edit the prompt, Keep v1
- Compare: "Version 2 fixes the steam and the spoon. One minor note stays: the plate edge is close to the caption area, which the edit can handle." / Approve v2, Keep v1, Regenerate again
- Approved: "Version 2 approved" / "Maher's notes and the prompt are saved with the clip." / See your week, Make another clip
- Failed: "Kling did not return a clip" / "The request ended without a video. Credits used for this attempt: [N]. Cause not confirmed." / Try again, Continue without the clip
- Cap: "You have used all 700 Higgsfield credits" / "Maher cannot make another clip. You can approve version 1 or fix the steam in the edit." / "Regenerate not available" / Fix in edit, Approve anyway, Regenerate (disabled)

## Design choices
- Spending is always a separate, explicit step with the cost beside the button (frames 1, 4, 8), matching the credit-governance rule in Maher's brief and the 700 cap.
- The prompt diff (frame 4) shows exactly what Maher changed and why, as in Maher's "track every version" requirement.
- Maher gives a recommendation (Regenerate / Approve v2) but the user decides.

## Also fixed
- The icon used for play was Natashh's eye icon; replaced with a drawn play triangle.

## Not drawn, and open
- Playing the clip (no paused/playing/scrubbing states); zooming into a single frame; a third version; editing the prompt (no state for the Edit the prompt button); a note filter; mobile.
- The compare frame does not show all seven scores or the notes for v2.
- Scores are shown out of 10 with example values only; Maher's real rubric weighting and whether an overall score is shown are undecided. "Overall [n] / 10" is a placeholder.
- Not checked: contrast (muted text, disabled Regenerate), keyboard focus, captions for the video. Nothing tested with users.
