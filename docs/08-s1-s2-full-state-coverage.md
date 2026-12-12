# S1 and S2: full state coverage

Figma: file 7oVD5QPlj46AxFd2AF37SG, page "Hrishi workspace", section "Hackathon app · Screens -Claude" (13648:7585). One row per flow, left to right in journey order. Row 1 = S1 (8 frames), row 2 = S2 (11 frames). Natashh Dark, 1440 wide. All copy is draft; no row approved. Nothing here has been tested with users, checked for contrast, or built for mobile.

## S1 Onboarding, left to right
| # | Frame | Id | Journey moment |
|---|---|---|---|
| 1 | First visit (empty) | 13659:15912 | Blank form, restaurant preselected |
| 2 | Default (filled) | 13648:7586 | Demo prefilled with placeholder café |
| 3 | Error (city, channel) | 13648:7690 | Submit with a missing city and no channel |
| 4 | All fields need attention | 13659:16026 | City, description and channel all missing |
| 5 | Other sector selected | 13659:16132 | Clinic selected; preview covers restaurants and cafés only; start disabled |
| 6 | Submitting | 13648:7790 | Button loading |
| 7 | Could not start | 13659:16240 | Start request failed; answers kept; Try again |
| 8 | Starting (success) | 13659:16313 | Summary of answers, agents "Getting ready", then hands off to S2 |

## S2 Agents working, left to right
| # | Frame | Id | Journey moment |
|---|---|---|---|
| 1 | Starting | 13661:16144 | Step 1 of 7, only Nora working, empty searches panel |
| 2 | Working | 13657:15533 | Mid-run, step 4 working |
| 3 | Step open | 13661:16364 | Step 4 expanded: reason, tool, sources, link to the videos |
| 4 | Stop confirm | 13661:17345 | Modal: Keep going or Stop run |
| 5 | Stopped | 13661:17589 | Finished steps kept; Resume or Start over |
| 6 | Welcome back | 13661:17826 | Returned later; agents on step 6 |
| 7 | Few videos found | 13661:16610 | Paused; Continue with [N] videos or Broaden the search |
| 8 | Oriane unreachable | 13657:15762 | Saved-results fallback; Try Oriane again |
| 9 | Agent failed | 13661:16856 | Kling gave no clip; Try again or Continue without the clip |
| 10 | Credit limit reached | 13661:17104 | 700 / 700; clip skipped; run carries on |
| 11 | All done | 13657:16000 | Success; See what is winning (to S3) |

## New copy (draft)
- S1-E empty: city helper "For example: Dubai"; description error "Add one sentence about your place."
- S1 other sector: "This preview covers restaurants and cafés only. Choose Restaurant or café to start." / note "Choose Restaurant or café to start."
- S1 could not start: "We could not start your agents" / "Nothing was lost. Your answers are saved. Try again in a moment." / Try again
- S1 starting: "Your agents are starting" / "Here is what they know so far. This takes a few seconds." / button "Opening your agents at work" / chip "Getting ready"
- S2 starting: "Your agents are starting" / "Nora is searching first. Your other agents join in as soon as she has results." / "About 90 seconds left" / "Queries appear here as Nora runs them."
- S2 step open: "Maher compares hooks, shot length and on-screen text across the winning videos, then notes what they share. He marks how sure he is about each pattern." / tags Reason, Tool · Oriane frames, Sources · [N] videos / link "Open the winning videos →"
- S2 stop: "Stop your agents?" / "Your agents will stop after the step they are on. Everything they have finished is kept." / Keep going, Stop run
- S2 stopped: "You stopped your agents" / "Your finished steps are kept. Resume where you left off, or start again with new answers." / Resume, Start over
- S2 welcome back: "Welcome back" / "Your agents kept working while you were away."
- S2 few videos: "One quick decision" / "Nora found fewer videos than usual. Choose how to go on." / "Only [N] videos matched" / "Your agents can still write your plan, but with fewer examples. Maher will mark his confidence as low."
- S2 failed: "One step needs you" / "Maher could not make the test clip" / "Kling did not return a clip. Your shot list is safe."
- S2 credits: "You have used all 700 Higgsfield credits" / "Maher will finish the shot list and prompts, but he cannot make a new clip. Your agents carry on."

## Not drawn, and open questions
- S2: a single agent failing before step 6; Oriane returning zero videos (S3 has its own empty state); "Try again" and "Broaden the search" results; offline (judged not needed in a replay).
- S1: city autocomplete or invalid city; a description that is too long; leaving mid-form and returning to a saved draft; a hosted invite-code gate.
- The Stop run button was added to the earlier Working and Oriane-unreachable frames too.
- The disabled "Start my agents" button in the other-sector frame goes against the usual advice of never disabling submit. A reason is shown, but decide whether to keep it.
- Whether "Stopped" should keep spent Higgsfield credits visible is undecided; Kling's cost per clip is unchecked.
- Failed-step red text and 55% waiting rows were not contrast-checked.
