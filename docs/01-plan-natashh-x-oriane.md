# Design Hackathon — Plan: Natashh's AI team x Oriane (Open track)

Sponsors: Mobbin (design patterns), Devin (build agent), Oriane (social video data).
Track: **Open track** — any app where social content from Oriane is the raw material.
Folder rule: everything for this hackathon lives in `FOR CLAUDE/Design hackathon/`. Nothing here is copied into, or edits, `natashh-identity/` or any Natashh file.

## What Oriane is (verified vs not)
Verified on app.oriane.xyz: AI video search over Instagram and TikTok. You type a natural-language query ("Most engaging unboxings lately", "Videos where the word 'L'Oréal' was pronounced", "Creators with 10x more views than followers") and get matching videos. Sign-up and log-in exist; it also has Data Apps, Mini Tools, a Prompt Library and a Playbook ("teaches your AI tool how to search Oriane / turn Oriane data into a game changer").
From Product Hunt / third-party listings (NOT verified, marketing claims): it analyses frames, audio transcript, metrics and account context per video, and its API is open.
**Not yet known:** API auth, rate limits, response shape, whether results include video URLs or thumbnails, cost. Ask the organisers first (see section 7).

## 1. The idea in one line
**Natashh's agents watch what is working on Instagram and TikTok in a small business's own sector (via Oriane), then turn it into a ready-to-approve content plan, scripts and creative briefs, with a human approving every post.**

Working name: **Natashh Reel Room** (placeholder).

## 2. Why this fits the Open track
Oriane is the raw material: sector-specific, ranked, structured video intelligence. Natashh's agents are the processing and action layer. The judges see a real product, not a dashboard on top of search results.

## 3. Which agent does what
| Agent | Role in this build | Oriane use |
|---|---|---|
| **Nora** (strategy lead) | Takes the business profile, runs the show, produces the weekly "what to post and why" brief | Orchestrates queries; reads trend summaries |
| **Ronnie** (SEO & local) | Local angle: UAE/local-language hooks, hashtags, location cues | Queries like "[sector] videos in Dubai with most interactions" |
| **Sara** (content & copy) | Writes hooks, captions, on-screen text, scripts modelled on winning structure (not copied) | Reads transcripts/captions of top videos for hook patterns |
| **Maher** (AI film director & video lead, own Hermes profile) | Analyses winning videos via Oriane, writes Pattern Report, shot list, visual direction, thumbnail notes; sends detailed prompts to Higgsfield (Kling 3.0 for now); QCs each result frame by frame and decides approve / regenerate / fix in edit | Holds the Oriane API key; reads frames, transcripts, on-screen text and metrics of top videos |
| **Adam** (performance) | Picks which ideas to bet on; benchmarks the client's account against sector winners | "Creators with 10x views vs followers" = outlier benchmark |
| **Aladdin** (websites) | Out of scope for the demo, one line in the pitch: winning videos later feed the site's landing copy | none |

Demo should show 3 to 4 agents, not all six. Recommended: Nora, Sara, Maher, Adam. Rishi is not in this build; his shot-list and visual-direction tasks now belong to Maher.

## 4. The core flow (this is the demo)
1. **Onboard (30 s):** pick a sector (restaurant/café, clinic/salon, gym/wellness, car garage/showroom) + city + one sentence about the business.
2. **Listen:** Nora fires 5 to 8 Oriane queries for that sector: top by interaction, outliers (views >> followers), rising formats, what competitors do, what to avoid.
3. **Pattern board:** the app shows the winning videos as cards (thumbnail, views, interactions) clustered into 3 to 4 named **formats** (e.g. "Behind the pass", "Before/after", "Staff POV").
4. **Agents work:** Sara drafts hooks and scripts per format, Maher analyses the winning videos, writes shot lists, generates the clips on Higgsfield and QCs them, Adam ranks them with a one-line reason each, citing the source videos.
5. **Human approval:** a 7-day plan with an Approve / Edit / Skip on each item. This mirrors Natashh's "built by agents, supervised and curated by humans" USP and is the strongest differentiator in the pitch.
6. **Output:** exportable weekly calendar (and, stretch, a one-tap handoff to a video generator).

## 5. Design angle (hackathon is design-sponsored)
- **Mobbin (research done 2026-12-12, see `02-mobbin-research.md`):** real patterns for: onboarding, feed/card boards, approval queues, calendar/planner, and agent "working" states. Collect 6 to 10 references into a Mobbin collection and cite them on a "design decisions" slide. This is likely what the Mobbin judges look for.
- **Look and feel:** a separate hackathon identity, not the Natashh brand files. If you want visual kinship, rebuild from scratch in this folder rather than importing tokens, so the projects stay independent.
- **Signature UI moment:** agents visibly "working" (streaming status per agent), then the pattern board assembling. Needs real loading, partial and error states, since Oriane calls will be slow or fail live.
- Per your design rules, any Figma screens would need the product-context, design-system and UI-states skills loaded first. For a hackathon I suggest going straight to code with Devin and skipping Figma, unless you want a frame for the pitch deck.

## 6. Devin and build plan
Split of work (hackathon clock is the constraint):
- **You / Claude:** product brief, agent prompts, data contracts, pitch.
- **Devin:** scaffold the app (suggest Next.js/React + Tailwind to match your stack), Oriane client, agent orchestration, UI from the Mobbin references.
- **Claude API** for the agent reasoning (Nora/Sara/Maher/Adam as four system prompts over the same Oriane results).
Build order: (1) one hardcoded Oriane query rendering as cards, (2) format clustering, (3) one agent producing scripts, (4) the approval queue, (5) polish + fallback.
**Fallback:** pre-fetch and cache results for the 4 sectors so the demo never depends on live Oriane or wifi.

## 7. Questions to ask the Oriane team today
1. How do we get API access/keys, and what are the limits for the hackathon?
2. Does a result include the video URL, thumbnail, transcript and visual description, or only metrics?
3. Can we filter by country/city and by language (UAE English/Arabic content)?
4. Is there an MCP or official skill (their Prompt Library / Playbook look made for exactly this)?
5. Terms on storing or displaying results and thumbnails in an app?

## 8. Risks
- Unknown API shape; mitigate with the questions above and cached results.
- Two-track overlap: stay clearly in Open (we create new content plans), do not drift into "an aggregated feed", which is the Doom scroll track.
- Copying: scripts must borrow structure and pattern, not reproduce a creator's video. Say this on screen.
- Do not put real client data or private Natashh data (pricing, invite codes) in the demo.

## 9. Pitch outline (3 min)
1. The problem: small businesses know they should post, don't know what works in their sector.
2. Live: pick "restaurant, Dubai", watch Oriane + agents build a week of content.
3. The human-in-the-loop approval moment.
4. How Mobbin shaped the UX, how Devin built it, what Oriane made possible.
5. Where it goes: the same loop powers Natashh's agent suite.

## Decided
- Live demo sector: **restaurant/café** (confirmed 2026-12-12). Cache results for the other three sectors only as a stretch.
- Starter Oriane queries for the demo (adapt to whatever the API supports): "restaurant videos with the highest interaction counts in Dubai", "creators chefs with the highest interaction counts", "cafe creators with 10x more views than followers", "most engaging food reveal / behind-the-kitchen videos lately", "most viewed café tour / menu-highlight videos".

## Maher (updated 2026-12-12 from the Hermes build brief)
**Scope.** Built as a dedicated Hermes profile: SOUL.md, a skills library, knowledge base, Oriane MCP, Seedance handoff spec and a frame-level QC pipeline. Replaces Rishi in this hackathon plan only; no Natashh files or Rishi's profile were touched.
**Access.** He already has Oriane's API key, and Higgsfield is connected to Hermes through Composio.

**His loop in our demo:**
1. **Analyse** (Oriane): small, cheap queries first, then a Pattern Report for restaurant/café (hook types, shot length, pacing, framing, text style, audio, length, CTA), normalised by followers, with confidence levels.
2. **Direct:** concept, shot list (timecode, size, angle, lens, movement, lighting, audio, on-screen text, purpose), visual bible, edit plan.
3. **Generate:** convert each shot into a Higgsfield prompt for **Kling 3.0** (decided 2026-12-12: cheaper; Seedance stays supported in his handoff spec but is not used for now), with a reference pack and chained clips for continuity.
4. **QC:** frames at 10 fps+, contact sheets, audio check, 1 to 10 rubric, timestamped notes, then APPROVE / REGENERATE / FIX IN EDIT with a revised prompt and a version log.
5. **Hand back** Markdown + JSON so Nora, Sara and Adam can consume it.

**Constraints that shape the restaurant demo** (from the brief; re-verify against Oriane's docs):
- Only profiles with 5,000+ followers are indexed, so tiny local restaurants will not appear. Benchmark against bigger Dubai food accounts and creators.
- Transcripts only for 5,000+ view videos; frames and visual similarity only for 20,000+ views in the last ~90 days. Fall back to captions, on-screen text and hashtags.
- Searches are billed per returned item. Start with small pages, use totals first, never page past totalCount.
- New posts take up to a week to appear.

**Hackathon implications:**
- **Speed.** Generation plus a QC loop is slow and costs credits. Pre-run it for the demo restaurant, cache the Pattern Report, the shot list, one generated clip and its QC report, and show the loop live only on one short shot.
- **Integration question.** Maher lives on Hermes, while the app's other agents are Claude API prompts. Decide how the app reaches him: (a) Hermes API/CLI call, (b) he runs offline and the app displays his saved outputs, or (c) re-implement his prompts inside the app. (b) is safest for a hackathon.
- **Text and people.** His brief plans overlay text in edit, not in-video, and no real-person likenesses. Keep that on screen: it answers "is this safe to post?".
- **Credit governance.** Set a hard credit cap for the event so test generations cannot run away.

## Decided 2026-12-12 (round 2)
- **Video model:** Kling 3.0 only, because it is cheaper.
- **Higgsfield cap: 700 credits total for the hackathon.** Maher must get an estimate and approval before any generation, stop at the cap, and keep a running ledger (see `fixtures/README.md`). Kling 3.0's per-clip credit cost is not yet checked; get it from Higgsfield's cost estimate before planning how many clips fit.
- **Oriane:** no cap set, but it is still billed per returned item, so Maher keeps queries small.
- **Demo method:** everything demoed from **saved responses**. The prototype plays back a scripted run for all agents (Nora, Sara, Maher, Adam), with loading and "working" states animated. Live calls are optional extras, never a dependency. Spec in `fixtures/README.md`.

## Open decisions for you
- Name for the hackathon product (placeholder: Natashh Reel Room).
- How the app reaches Maher: Hermes call, saved outputs, or re-implemented prompts (see Maher section).
- Show Natashh branding in the pitch, or present as a standalone product with Natashh as the "team behind it".
- Team size and who owns design vs build.
