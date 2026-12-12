# Build brief for Devin: Natashh x Oriane hackathon app

Status: **superseded by `16-devin-master-brief.md`.** The design lives in Figma (file key `7oVD5QPlj46AxFd2AF37SG`), so Devin needs view access to that file before it starts. Everything else it needs is in this repo.

## 1. What to build
A web app where a small food-and-drink business gets a week of approved, evidence-backed short-video content. AI agents scan Instagram/TikTok trends (via Oriane), study what is winning, write scripts and shot lists, generate and QC a test clip (Kling 3.0 via Higgsfield), and the user approves, edits or skips each idea.

**It is a demo.** Every agent response comes from saved JSON (see section 5). No live calls to Oriane, Higgsfield or any model. Show a visible "Replaying a saved run" chip on every app screen.

Demo business: a Dubai restaurant/café, **name still undecided**. Use placeholder `[Business name]`.

## 2. Design source of truth
- Figma file `7oVD5QPlj46AxFd2AF37SG`, page "Hrishi workspace" (node `8722:21496`).
- App screens: section `13648:7585`, one row per flow, left to right. Marketing home: frame `13651:7734` (1440 wide).
- Design system: **Natashh** tokens, components and brand. Tailwind theme already exists at `design/tailwind-theme.css`. Use it, and do not add colours, sizes or components that are not in it. If something is missing, stop and ask.
- Fonts: Space Grotesk (titles) and Instrument Sans (body). Dark mode is the default. Light sections appear only on the marketing home.
- Colour rule: purple is a highlight only (selected chips, small labels, soft glows). Gold marks approved/active.
- Copy is in the Figma frames and in `05` to `11` (per-screen notes). All numbers shown as `[N]` and `@[handle]` are placeholders to be filled from the fixtures.

## 3. Screens and states (all frames are 1440 wide, desktop only)
| Flow | Frames (name, node id) |
|---|---|
| Marketing home | Home, `13651:7734` |
| S1 Onboarding (8) | First visit `13659:15912`, Default `13648:7586`, Error `13648:7690`, All fields need attention `13659:16026`, Other sector selected `13659:16132`, Submitting `13648:7790`, Could not start `13659:16240`, Starting `13659:16313` |
| S2 Agents working (11) | Starting `13661:16144`, Working `13657:15533`, Step open `13661:16364`, Stop confirm `13661:17345`, Stopped `13661:17589`, Welcome back `13661:17826`, Few videos found `13661:16610`, Oriane unreachable `13657:15762`, Agent failed `13661:16856`, Credit limit reached `13661:17104`, All done `13657:16000` |
| S3 Winning videos (6) | Loading `13664:17177`, Success `13664:17274`, Source video open `13664:17561`, Thin data `13664:17898`, No results `13664:18166`, Could not load `13664:18218` |
| S4 Scripts and shot list (7) | Writing `13665:17485`, Maher still writing `13665:17580`, Hooks and captions `13665:17718`, Shot list `13665:17860`, Visual direction `13665:18023`, Change requested `13665:18135`, Could not write `13665:18278` |
| S5 Video review (9) | Ready to send `13667:17847`, Generating v1 `13667:17920`, Review of v1 `13667:17987`, Revised prompt `13667:18123`, Generating v2 `13667:18210`, Compare v1 and v2 `13667:18280`, Approved `13667:18380`, Kling did not return a clip `13667:18482`, Credit limit reached `13667:18565` |
| S6 Approval queue (9) | Default `13674:18161`, Idea open `13674:18439`, Editing a hook `13674:18743`, Partly decided `13674:19015`, All skipped `13674:19284`, Confirm `13675:18726`, Saving `13675:19006`, Could not save `13675:19285`, Another idea `13675:19566` |
| S7 Week and export (6) | Approved `13677:19162`, Clips missing `13677:19261`, Exporting `13677:19375`, Export ready `13677:19476`, Export failed `13677:19585`, Nothing approved `13677:19696` |

Journey: Home -> S1 -> S2 -> S3 -> S4 -> S5 (generate, review, regenerate, approve) -> S6 -> S7.
Each frame is a **state** of one screen. Build one route per screen and drive the state from the fixture and from a small demo control (for example a state switcher under `?state=`), so a presenter can jump to any state, including the failures.

## 4. Behaviour rules
- **Nothing is ever posted.** The app prepares a week and exports a PDF and CSV. Keep the "Nothing is posted" line wherever the design has it.
- **The human approval is the product.** Approve / Edit / Skip on every idea, a confirm step before saving, and Undo and Restore.
- **Credit meter** ("Higgsfield credits [N] / 700"): reads from `credit-ledger.json`. At 700 the Generate and Regenerate buttons are disabled and "Fix in edit" is offered (S2 and S5 credit-limit frames).
- **Cost check before any generation:** S5 shows an estimate; the real per-clip cost is **not confirmed** (see `14-hero-video-qc-and-cut.md`). Leave `[N]`.
- **Agent mascots:** Natashh Agent State component renders Nora, Maher, Sara, Adam in states Idle / Working / Needs your OK / Blocked / Paused / Done. Mascot art is in `public/agents/<agent>-<state>.webp` (640 px wide, 2x of the 320 px display size). Mascot size 320 x 573, bottom-right, cropped at the hips. Nora also has a thought bubble on every S1 state (copy in `13-agent-state-mascots.md`).
- **Failure states are demo-able:** Oriane unreachable falls back to saved results, an agent failing offers retry or continue, and a failed export keeps the week.

## 5. Data: saved responses
Read `fixtures/README.md` for the contract (12 files, run order, shared fields, credit ledger). **Most fixtures are not captured yet.** Only the hero video exists as real output. Until a fixture has `"status": "final"`, show a clearly labelled placeholder, never invented view counts or account names.
Suggested approach: a typed loader per file with a Zod schema, and a "replay" runner that plays each agent step with a simulated delay.

## 6. Hero video
`hero-video/hero_rough_cut_v1.mp4`: silent, 1:1, 26.96 s. Place it in the home hero card (about 564 x 560). Autoplay, muted, loop, `playsinline`, with a poster frame and a reduced-motion fallback (static poster). It is a **rough cut**: no loop blend, 11.8 MB, not size-optimised. The ticker inside is scripted and captioned "Illustrative count".

## 7. Not done, so do not assume
- No mobile or tablet layouts.
- No accessibility review (contrast, focus order, keyboard use, screen reader). Several dimmed states may fail contrast.
- No prototype links in Figma. Buttons are not wired.
- City autocomplete, long-description overflow, multi-select of reference videos, inline hook editing and a third regeneration are not drawn.
- The five Oriane API questions in `01-plan-natashh-x-oriane.md` section 7 are unanswered.

## 8. Open decisions for the owner
1. Product name and whether the Natashh brand shows in the pitch.
2. Which restaurant/café is the demo business.
3. How the app reaches Maher's outputs: saved files (recommended) or a live call.
4. Whether the "Replaying a saved run" chip stays in the pitch.
5. Whether the disabled start button in the other-sector state stays.
