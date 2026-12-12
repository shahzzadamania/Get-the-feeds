# Agent state portraits: where they sit and what Nora says in S1

The portraits are Natashh's existing "Agent State" renders (component set 13516:3185 in "Shaz Playground"): each agent has Working, Idle, Needs your OK, Blocked, Paused, Done, Setting up and Offline. Nothing new was generated. "Setting up" and "Offline" are not used yet. All thought-bubble lines are draft copy; nobody has approved them and they have not been tested with users.

## S1: Nora at the bottom right, with a thought bubble
| S1 frame | Nora's state | Bubble (draft) |
|---|---|---|
| First visit (empty) | Idle | "Hi! Tell me about your place. I have a great memory and a lot of notebooks." |
| Default (filled) | Needs your OK | "That looks great. Press start whenever you are ready. I will be right here." |
| Error (city, channel) | Blocked | "I need a city and a channel. I am good, but I cannot scout the whole planet." |
| All fields need attention | Blocked | "Three small blanks, zero big problems. You have got this." |
| Other sector selected | Paused | "Clinics are on my list. For this preview it is cafés only. Deep breath." |
| Submitting | Working | "Sharpening my pencils and starting the search." |
| Could not start | Blocked | "Well, that was not in the plan. Your answers are safe. Try again?" |
| Starting (success) | Done | "We are off! Thumbs up from me." |

Layers are named "Nora · mascot", "Nora · thought bubble" and "Nora · thought bubble tail" so they can be found or removed. Tone note: the jokes are light and never blame the user; in the two error frames the humour is kept to one short line, and the useful message stays in the form's own error text.

## Other screens: agent portrait in the matching state (no bubble)
Placed at the bottom right only where an automatic overlap check found free space; otherwise skipped. Layers are named "Agent · mascot".
| Screen and state | Agent, state |
|---|---|
| S2 Starting, Working | Nora, Working |
| S2 Step open | Maher, Working |
| S2 Stopped | Nora, Paused |
| S2 Welcome back | Nora, Idle |
| S2 Few videos found | Nora, Needs your OK |
| S2 Oriane unreachable | Nora, Blocked |
| S2 Agent failed | Maher, Blocked |
| S2 Credit limit reached | Maher, Paused |
| S2 All done | Nora, Done |
| S3 No results (inside the card, replacing the icon) | Nora, Blocked |
| S3 Could not load (inside the card, replacing the icon) | Nora, Blocked |
| S5 Ready to send, Revised prompt, Compare | Maher, Needs your OK |
| S5 Generating v1, Generating v2 | Maher, Working |
| S5 Approved | Maher, Done |
| S5 Kling did not return a clip | Maher, Blocked |

## Not placed
- S2 Stop confirm (modal); S3 Loading, Success, Source video open, Thin data; S4 all seven frames; S5 Review of v1 and Credit limit reached: the right side is full, so a portrait would overlap content.
- The marketing home already shows the agent portraits in its team section and bottom banner.
- S4 and the full-width S3 frames could take a portrait if you want the layout to make room (for example by narrowing the document column).

## Open
- Whether Nora should speak in bubbles on later screens too, or only in S1.
- Whether humour suits the error states for a real product; it is a tone decision for you.
- Bubble text is 236 px wide and about 13 px type; contrast not checked.

## Proportions (updated from your hand-edited S1 first-visit frame)
- Agent portrait: 320 x 573 px (scale 1.21 of the 264 x 473 render), right edge 14 px past the frame's right edge, bottom 156 px past the bottom edge, so the figure is cropped at about the hips by the frame and sits at x = frame width - 306, y = frame height - 417.
- Thought bubble: 286 px wide, 14 px text, its bottom edge level with the top of Nora's head area (y = 689 in a 960-high frame, moved down with the frame in taller ones), right edge at x = 1170, with the two tail circles (16 px and 9 px) just right of it.
- Applied to all eight S1 frames and to the agent portraits on S2 (Starting excluded below) and S5 screens.
- To make room, some frames were made taller by adding bottom padding: S2 Starting +9, Working +57, Stopped +37, Welcome back +81, All done +39; S5 Ready to send +31, Revised prompt +167, Approved +49, Kling did not return a clip +115. Heights in the screens section therefore differ more than before; the one-row-per-flow layout is unchanged.
- The two S3 cards keep their smaller in-card portrait (about 111 x 199), because a large cropped figure does not suit a centred card. Say if you want them changed.
- Not checked visually: every frame after the resize. Checked: S1 error, S2 Working, S5 Revised prompt (all consistent with your reference).
