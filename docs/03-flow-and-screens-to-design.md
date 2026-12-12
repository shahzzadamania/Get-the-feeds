# What needs to be designed: flow, screens, states

First draft, 2026-12-12. Built with the product-designers-pack skills (user flow, UI states, product context, design-system rules). No research exists for this app, so every user line and branch is an **assumption** and says so. Nothing here is tested.

## 0. Gaps that change the design (answer before drawing)
1. **No design system for the hackathon app yet.** I won't invent hex values or components. Decide the base (suggestion: Tailwind + shadcn/ui, since Devin builds in React/Tailwind; the Natashh tokens stay out so the projects stay independent). Until then every screen uses placeholder styling.
2. **Who is the user?** Assumed: a Dubai restaurant or café owner/manager, with no marketing team. Not researched. The real audience at the event is the judges.
3. **Is the run live or saved?** Plan says saved responses. The UI needs a small, honest "Replaying a saved run" label so judges are not misled.

## 1. Product context (lean)
| Item | Content | Source |
|---|---|---|
| User | Restaurant/café owner or manager, Dubai, posts on Instagram/TikTok, no video team | assumption, not researched |
| Job | "Tell me what to post this week, why it will work, and give me the video, so I only have to approve" | assumption |
| Core promise | Agents do the research and production; a human approves everything | from your plan |
| Never does | Never posts without approval; never reproduces a creator's video; never shows people's faces/real likenesses from AI; never hides that results are saved/replayed | from plan + Maher's rules |
| Constraints | Web prototype; Oriane limits (5k+ follower accounts, last ~2 years, frames last ~90 days); Kling 3.0 only; 700 Higgsfield credits | from our decisions |
| References | Mobbin board (Figma node 13644:7585) | research done |

## 2. The one task
**Task:** get a week of approved, evidence-backed video content for a restaurant/café. **Ends when:** the 7-day plan is approved (and one generated clip is approved or sent back).

### Main path
| Node | User does | System responds | Next | Assumption |
|---|---|---|---|---|
| 1 Onboard (S1) | Picks restaurant/café, city, writes one sentence, picks channels | Shows "Your agents are starting" and a short summary of the business | 2 | short setup is enough (Buffer/Hootsuite pattern) |
| 2 Watch agents work (S2) | Watches, can open a step | Shows each agent's steps live: Nora runs Oriane searches (query chips), Maher analyses, Sara writes, Adam ranks; shows time left | 3 | users want proof of work, not a spinner (Rox/Browserbase) |
| 3 See what's winning (S3) | Browses format rows, opens a video card | Shows 3 to 4 named formats, each with real videos and views/interaction numbers; "Why this works" per format | 4 | evidence builds trust |
| 4 Read the outputs (S4) | Opens Sara's scripts and Maher's shot list | Chat-left / document-right: hooks, captions, shot list, visual direction, each citing source videos | 5 | |
| 5 Review the video (S5) | Plays the generated clip, reads the QC notes | Shows Maher's scored QC, timestamped notes, verdict (approve / regenerate / fix in edit), credits used / 700 | 6a/6b | |
| 6a Approve clip | Approves | Marks clip approved, adds to plan | 7 | |
| 6b Ask to regenerate | Clicks Regenerate | Shows the revised prompt and what changed, the credit cost, a generating state, then v2 and a v1/v2 compare | 5 | one regeneration fits the credit cap |
| 7 Approve the week (S6) | Approves, edits or skips each of 7 plan items | Each item shows the idea, why (Adam's reasoning), source videos, schedule time | 8 | per-item approval is the product (Wix/AirOps) |
| 8 Finish (S7) | Confirms | Shows approved calendar; offers export; nothing is posted | end | export, not publish, for the demo |

### Branches, failures, leaving and returning
| At node | What if | Branch | Seen in evidence |
|---|---|---|---|
| 2 | Oriane is slow/unavailable | Fall back to the saved run with the label "Using saved results" | assumed |
| 2 | User leaves and returns | Run state persists; returns to the step they left | assumed |
| 3 | A format has thin data (small accounts not indexed) | Show "limited data" badge with confidence level | from Oriane limits |
| 5 | Kling result is poor | Maher recommends regenerate; show reasons | from Maher's QC |
| 5/6b | Credit cap (700) reached | Block regenerate, show remaining credits, offer "fix in edit" | from our cap |
| 7 | User skips every item | Plan empty state with "Ask agents for new ideas" | assumed |
| any | User goes back | Back preserves choices | assumed |

## 3. Screen inventory and priority
| # | Screen | Pattern (Mobbin row) | Priority | Notes |
|---|---|---|---|---|
| S1 | Onboarding | S1 | P0 | one screen, three fields |
| S2 | Agents working | S2 | P0 | the signature moment; four agents visible |
| S3 | Winning-video board | S3 | P0 | the Oriane evidence; most important for the sponsor |
| S4 | Agent outputs (scripts, shot list) | S4 | P1 | document view with citations |
| S5 | Video review + QC (Maher) | S7 + S8 | P0 | shows Kling clip, timestamped notes, regenerate with credit cost |
| S6 | Approval queue + 7-day plan | S5 + S6 | P0 | the human-in-the-loop moment |
| S7 | Approved plan / export | S6 | P1 | |
| X1 | Credit meter (700) | S8 | P0 | persistent component |
| X2 | Source drawer (Oriane video details) | S3 | P1 | |
| X3 | "Saved run" banner | none | P0 | honesty label |

**Design order:** (1) pick the base system, (2) S3 and S6 (the two hardest and most important), (3) S2, (4) S5, (5) S1, (6) S4, S7, X-components. Each P0 screen needs its states before it goes to Devin.

## 4. States and edge cases (screens x states)
D = to design, N = not needed (reason). All cells are "missing" until a frame exists.
| Screen | Loading | Empty | Error | Partial | Success | Offline |
|---|---|---|---|---|---|---|
| S1 | N (no data) | N (form) | D validation | N | D | N, demo runs from saved data |
| S2 | D (this is the screen) | N | D agent failed / Oriane down | D some agents done | D all done | N |
| S3 | D | D no results for query | D | D thin data badge | D | N |
| S4 | D | N | D | D generating | D | N |
| S5 | D generating % | N | D generation failed / cap reached | D v1 vs v2 | D approved | N |
| S6 | N | D every item skipped | D | D some approved | D | N |
| S7 | N | N | D export failed | N | D | N |
Edge cases to check: long restaurant names, Arabic names (English-only v1 per Natashh decision does not apply here; confirm for hackathon), very long scripts, smallest viewport (assume laptop/projector; mobile out of scope unless you say), very high/low view counts, a QC with many timestamped notes.

## 5. Open questions
- Base design system and fonts? (you)
- Demo restaurant/café name and city? (you)
- Does the app show all four agents or just their outputs? (you)
- Is mobile in scope for the demo? (you)
- How does the app display Maher's saved outputs and clips? (Hermes handoff, you/dev)
- Exact credits per Kling 3.0 clip, to size how many regenerations fit. (Higgsfield estimate)

## Decision
You confirm the task boundary, the P0 list and the open questions; Devin's side confirms which branches are possible as drawn.
