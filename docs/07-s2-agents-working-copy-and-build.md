# S2 Agents working: copy deck and build notes

Figma: file 7oVD5QPlj46AxFd2AF37SG, page "Hrishi workspace", section "Hackathon app · Screens -Claude" (13648:7585), second row under S1.
Frames (1440 wide, Natashh Dark): Working 13657:15533, Oriane unreachable 13657:15762, All done 13657:16000.
Built with Natashh variables, text styles, Chip, Button, Agent Avatar and Activity Row components; purple and gold radial glows as on S1. Pattern from Mobbin research row S2 (Rox / Browserbase step counter and run timeline).

## States drawn
- Working (partial): steps 1-3 done, step 4 working (gold outline), steps 5-7 waiting at 55% opacity. Nora done, Maher working.
- Oriane unreachable (error): gold banner with retry; step 1 reads "Saved results"; agents carry on from the saved run.
- All done (success): progress full, "Your week is ready", primary button to S3.
- Not drawn: a single agent failing mid-run; the credit cap being hit during Maher's clip step; leave-and-return (flow branches 3 and 6 in 03-flow-and-screens-to-design.md).

## Copy (draft, none approved)
| Id | Element | Copy |
|---|---|---|
| S2-01 | Overline / title | YOUR AGENTS AT WORK / Your agents are on it |
| S2-02 | Intro | Nora, Maher, Sara and Adam are working through your week. Nothing goes live without your approval. |
| S2-03 | Progress | Step 4 of 7 / About 40 seconds left |
| S2-04 | Steps | 1 Searching Oriane for winning videos; 2 Picking the real winners; 3 Studying hooks, shots and pacing; 4 Writing the Pattern Report; 5 Writing hooks, captions and scripts; 6 Directing the shots and a test clip; 7 Ranking ideas for your week |
| S2-05 | Step status | Done / Working / Waiting / Saved results |
| S2-06 | Agents panel | Your four agents, with role lines as in S1 and a status chip each |
| S2-07 | Searches panel | What Nora searched; Found [N] videos · kept [N] winners |
| S2-08 | Header chips | Higgsfield credits 0 / 700 / Replaying a saved run |
| S2-09 | Done title and intro | Your week is ready / Your agents found what is working and drafted your plan. Next, see the videos behind it. |
| S2-10 | Done button | See what is winning |
| E-01 | Oriane unreachable | We could not reach Oriane / Your agents are using saved results from a past run. You can try Oriane again. / button Try Oriane again / step note: Oriane did not respond · using saved results |

## Open items and honesty notes
- The four query chips (Dubai café breakfast reels and so on) are made-up examples. Replace them with the real queries from Maher's Oriane run once captured.
- Every [N] is a placeholder; "About 40 seconds" is a guess for the replay, not measured.
- Step 6 says Kling; the credit meter reads 0 / 700 and is a static chip, not the full X1 component.
- "Try Oriane again" is not wired; in a replay it would restart the run.
- Row opacity of 55% for waiting steps may fail contrast; no accessibility check was run. No mobile layout.
