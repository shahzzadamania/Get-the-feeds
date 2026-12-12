# S4 Scripts and shot list: copy and build notes

Figma: section "Hackathon app · Screens -Claude" (13648:7585), fourth row, left to right. Natashh Dark, 1440 wide. Layout from the Jasper chat-left / document-right reference in 02-mobbin-research.md: a chat panel (420) with Nora, Sara, Maher and a change-request input, and a document panel (860) with three tabs.

All text is draft and every hook, script line, shot and visual note is an EXAMPLE I wrote to show the layout. None comes from Oriane or from Sara or Maher. A header chip says "Example text". "[N]" is a placeholder for a real count. Palette swatches are empty with "[HEX]" because no look has been chosen.

## Frames, left to right
| # | Frame | Id | Journey moment |
|---|---|---|---|
| 1 | Writing | 13665:17485 | Sara writing, Maher waiting, skeleton cards |
| 2 | Maher still writing | 13665:17580 | Hooks ready; shot list in progress |
| 3 | Hooks and captions | 13665:17718 | 3 hook cards, each with a source chip; Make the test clip |
| 4 | Shot list | 13665:17860 | 6-shot table for 15 seconds; shot 3 flagged as riskiest; "Why this order" |
| 5 | Visual direction | 13665:18023 | Palette placeholders, light, lenses, look and sound, on-screen text |
| 6 | Change requested | 13665:18135 | User asks to shorten hook B; hook B dimmed "Updating" |
| 7 | Could not write | 13665:18278 | Maher failed; Try again / Continue with the hooks only |

## Copy (draft)
- Overline "SCRIPTS AND SHOT LIST"; title "Scripts and shot list for Dish reveal in one shot"
- Subtitle: "Sara writes the hooks and captions. Maher writes the shot list and visual direction. Each line cites the winning videos it comes from."
- Writing state: title "Your agents are writing"; "Sara and Maher are working from the winning videos. This takes a few seconds."
- Chat: Nora "Handing over 4 formats from [N] videos. Starting with Dish reveal in one shot."; Sara "I wrote 3 hooks, each with a script and a caption. Hook A follows the pattern from [N] winning videos."; Maher "I wrote a 6-shot list for 15 seconds. Shot 3 is the riskiest to generate, because it needs steam to look right."
- Input: label "Ask for a change", helper "Sara and Maher update the draft", example "For example: make hook B shorter"; user line "Make hook B shorter and use less text on screen."
- Hook card: "HOOK A", status "Ready", source chip "Based on [N] videos in [format]", buttons "Edit" and "Use this hook"
- Shot list: columns #, TIME, SHOT, MOVEMENT, WHAT HAPPENS, SOURCE; chips "6 shots", "15 seconds", "9:16 vertical", "Shot 3 is the riskiest to generate"
- "WHY THIS ORDER": "The dish appears in the first second, as in [N] of the winning videos. Text is added in the edit, not generated in the clip, because generated text is often garbled."
- Visual direction notes: LIGHT, LENSES AND CAMERA, LOOK AND SOUND, ON-SCREEN TEXT
- Next step: button "Make the test clip", chip "Estimate: [N] of 700 credits", "Maher shows the prompt and the cost before anything is sent"
- Error: "Maher could not write the shot list" / "The request did not finish. Your hooks and captions are kept." / Try again / Continue with the hooks only / "WHAT HAPPENS NEXT: With the hooks only, the plan can still be approved, but there will be no test clip." Maher chat: "I could not write the shot list. Your hooks are safe, and nothing was sent to Kling." Cause of the failure is not confirmed.

## Design choices
- The credit estimate sits beside the only action that spends credits, matching Maher's cost-governance rule and the Arcade / Magnific "cost on the button" reference.
- Each hook and shot cites its source videos, so S3's evidence carries through; "Source 1/2/3" and the format chips are placeholders for links into the S3 source drawer.
- Text overlays are planned for the edit, not the clip, per Maher's brief (generated text is unreliable).

## Also fixed
- S3 "One format has little data" banner had no side padding (icon touched the border); now 16/24.

## Not drawn, and open
- Editing a hook inline (the Edit button has no state); choosing which hook goes forward ("Use this hook" has no confirm state).
- Switching the format being scripted (only Dish reveal shown); a long script; an Arabic or mixed-language caption.
- The change request has one example; no state for a request the agents cannot do.
- A failure of Sara alone, and the "Continue with the hooks only" result, are not drawn.
- Not checked: contrast (muted text, the dimmed card at 60% opacity), focus order, mobile. Nothing tested with users.
