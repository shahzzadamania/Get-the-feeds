# S3 Winning-video board: copy and build notes

Figma: section "Hackathon app · Screens -Claude" (13648:7585), third row, left to right. Natashh Dark, 1440 wide. All copy is draft. Every "[N]" and "@[handle]" is a placeholder: no Oriane data has been captured, so no real numbers or accounts appear. Thumbnails are Natashh's existing Saffron Kitchen sample image, cropped, and each frame carries a "Sample thumbnails" chip.

## Frames, left to right
| # | Frame | Id | Journey moment |
|---|---|---|---|
| 1 | Loading | 13664:17177 | Maher is grouping videos; three skeleton format rows |
| 2 | Success | 13664:17274 | Four formats, five videos each, confidence badge per format |
| 3 | Source video open | 13664:17561 | Drawer over the board: metrics, why Maher picked it, first 3 seconds, data notes |
| 4 | Thin data | 13664:17898 | Banner "One format has little data"; last format shows 2 videos, low confidence |
| 5 | No results | 13664:18166 | Oriane found nothing; Broaden the search / Change my answers |
| 6 | Could not load | 13664:18218 | Oriane did not respond; Use saved results / Try again |

## Copy (draft)
- Overline "WHAT IS WINNING"; title "What is winning in Dubai cafés"
- Subtitle: "Maher studied [N] videos and grouped the winners into 4 formats. Open any video to see why he picked it."
- Filters: Dubai cafés, Instagram, TikTok, Last 90 days; "Sorted by views against account size"
- Format row: "FORMAT [n] · [N] VIDEOS", format name, "WHY THIS WORKS" + one sentence, confidence badge, "[N]× views vs followers"
- Formats (placeholders written by me, not from Oriane): Dish reveal in one shot; Behind the counter; Order with me (POV); Café walk-through
- Video card: "[N]K views", "[N]s", "@[handle]", "[N]× account size"
- Drawer: "SOURCE VIDEO"; Views, Likes, Views vs followers, Length; "WHY MAHER PICKED IT"; "FIRST 3 SECONDS"; chips "Transcript: yes", "Frames: not available (older than 90 days)"; buttons "Use as a reference", "Open on Instagram"
- Thin data: "One format has little data" / "Café walk-through is based on [N] videos. Maher marks it low confidence, so treat it as a guess." / badge "Low confidence · only [N] videos"
- Primary CTA: "See scripts and shot list" (to S4); secondary "Broaden the search"
- Empty: "No videos matched this search" / "Oriane found nothing for Dubai cafés on Instagram and TikTok in the last 90 days. Try another channel or a wider area."
- Error: "Oriane did not respond" / "Use the saved results from a past run, or try again." / title "We could not load the videos" / "Your agents' work is safe."

## Design choices tied to the research
- Rows of vertical thumbnails per format follow the Runway and Whop references in 02-mobbin-research.md; a source drawer follows the Frame.io and Vimeo side-panel pattern.
- Confidence is shown on every format so thin evidence is visible, in line with Maher's brief (state confidence, separate correlation from causation).
- The drawer says which Oriane data exists for that video (transcript, frames), reflecting the 5k/20k view and 90-day limits in Maher's brief. Those limits are unverified against Oriane's docs.

## Not drawn, and open
- Partial states beyond thin data (a platform missing), a filtered view, selecting several videos as references, TikTok-specific drawer.
- The "Use as a reference" action has no confirmation state yet.
- No scroll behaviour for the drawer with long hooks or long handles; no Arabic or right-to-left layout.
- The 4 format names and why-lines are my placeholders and must be replaced by Maher's real Pattern Report.
- Not checked: contrast (muted text on the dark surface, small chips), keyboard focus order, a mobile layout. Nothing is tested with users.
