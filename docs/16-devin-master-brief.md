# Master build brief: "Get the feeds" (Natashh AI team x Oriane)

For: Devin. Repo: `shahzzadamania/Get-the-feeds` (public). **The Next.js app is scaffolded and the marketing landing page (the home route `/`) is already built as real code. Start from it: see section 7.0 and `docs/19-landing-page-build-notes.md`.**
Status: draft v1, 2026-12-12. Written by the design side. Where something is not known or not decided, it says so. **Do not fill gaps with invented facts; ask.**

---

## 0. Read this first

**What you are building.** A desktop web demo of a product where four AI agents (Nora, Maher, Sara, Adam) turn Instagram and TikTok trend data into a week of approved short-video content for a Dubai restaurant or café. A human approves every idea.

**The most important constraint.** It is a **replay demo**. Every agent response comes from saved JSON in the repo. **No live calls** to Oriane, Higgsfield/Kling, Claude or any other API. No API keys. No backend required. It deploys to Vercel as a static-friendly Next.js app.

**Source of truth for design = Figma, not this repo.**
- File key: `7oVD5QPlj46AxFd2AF37SG`, page "Hrishi workspace" (node `8722:21496`).
- App screens: section node `13648:7585`. Marketing home: frame node `13651:7734`.
- You need **view access** to that file. If you cannot open it, stop and tell the owner. Do not guess the visuals.
- Every frame ID is in section 7. Build each frame as a state of its screen.

**Priority order if time runs out:** Home (**done, in `src/`**) -> S1 -> S2 -> S3 -> S6 -> S5 -> S4 -> S7. (S3 and S6 carry the sponsor evidence and the human-approval moment.)

**What "done" means:** a presenter can walk Home -> S1 -> ... -> S7 on a laptop or projector with no network, and can jump to any designed state (including failures) with a demo control. See the acceptance checklist in section 14.

---

## 1. Product context

| Item | Content |
|---|---|
| Event | A design hackathon sponsored by Mobbin (design patterns), Devin (build agent) and Oriane (social video data). Track: **Open track** (a new app where Oriane's social video data is the raw material). |
| User (assumed, not researched) | A Dubai restaurant or café owner/manager who posts on Instagram/TikTok and has no video team. The real audience on the day is the judges. |
| Job | "Tell me what to post this week, why it will work, and give me the video, so I only have to approve." |
| Core promise | Agents do the research and production. A human approves everything. Nothing is posted without a yes. |
| Never does | Never posts anything. Never reproduces a creator's video. Never presents saved/replayed results as live. Never shows invented numbers as real. Overlay text is added in the edit, not generated inside AI video. |
| Oriane | AI video search over Instagram and TikTok. The app only *replays* data captured earlier; it does not call Oriane. |
| Kling 3.0 (via Higgsfield) | The video model. Hard cap of **700 Higgsfield credits** for the whole hackathon. The app shows a credit meter and blocks generation at the cap. Nothing is generated live. |
| Name | **Undecided.** Working name "Natashh Reel Room". Repo name "Get the feeds". Use a single constant `PRODUCT_NAME` so it can change in one place. |
| Demo business | A Dubai restaurant/café, **name undecided**. Use a constant `DEMO_BUSINESS` with placeholder `[Business name]`. |

### The four agents (and two extras)
| Agent | Role shown in the app | Where they appear |
|---|---|---|
| **Nora** | Plans your week and finds what is working. Runs the Oriane searches. | S1 (with thought bubbles), S2, S4, S6/S7 |
| **Maher** | Studies top videos and directs the shots. Writes the Pattern Report, shot list and Kling prompts, and QCs each clip frame by frame. | S2, S3, S4, S5, S7 |
| **Sara** | Writes hooks, captions and scripts. | S4, S6 (editing a hook) |
| **Adam** | Ranks ideas by what is likely to perform. | S3/S6 |
| Ronnie | Local/SEO angle. | Marketing home team banner only |
| Aladdin | Websites. | Marketing home team banner only |

Rishi is **not** in this product (his tasks moved to Maher). Do not use his images.

---

## 2. Tech stack and architecture

**Already set up in the repo (do not re-scaffold; change only with a strong reason, and say so):**
- Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4, installed and building (`npm install`, `npm run dev`, `npm run build`). Deploy target: Vercel. `package.json`, `tsconfig.json` (path alias `@/*` -> `src/*`), `next.config.ts`, `postcss.config.mjs` and `src/app/globals.css` (imports `design/tailwind-theme.css`) exist.
- No database, no auth, no API routes needed. All data is static JSON imported at build time.
- Client-side state for the demo run (React context or Zustand), persisted to `localStorage` so "leave and return" works.
- Fonts: **Space Grotesk** (titles) and **Instrument Sans** (body) via `next/font/google`, already wired in `src/app/layout.tsx` (CSS variables `--font-space-grotesk`, `--font-instrument-sans`). The first dev or build needs network access to Google Fonts.
- Icons: draw from the Natashh set where possible; Lucide is acceptable as a stand-in, but see the "play icon" note in section 4.
- Testing: Playwright smoke test for the happy path + each failure path; `axe-core` accessibility scan in CI (see section 12).

**Folder layout (the app lives under `src/`; items marked DONE exist now)**
```
src/app/
  layout.tsx                # DONE fonts + metadata
  globals.css               # DONE tokens import, .theme-light (cream panels), focus ring, reduced motion
  page.tsx                  # DONE Marketing home = the landing page (route "/")
  start/page.tsx            # PLACEHOLDER for S1 (every "Try the preview" CTA links here): replace it
  run/page.tsx              # S2
  videos/page.tsx           # S3
  scripts/page.tsx          # S4
  review/page.tsx           # S5
  approve/page.tsx          # S6
  week/page.tsx             # S7
src/components/
  ui/                       # DONE Logo, Button (ButtonLink/ButtonPreview), Chip, AgentAvatar: reuse and extend these
  landing/                  # DONE Nav, Hero, HeroVideo, Proof, HowItWorks, Team, YouApprove, FinalCta, Footer, Glows
  ...                       # everything else from section 4
src/fixtures/               # saved responses (see section 9)
src/lib/
  demo-state.ts             # run state machine + persistence
  fixtures.ts               # typed loaders + zod schemas
  credits.ts                # ledger + cap logic
public/agents/              # 36 webp images (already in repo)
public/landing/             # DONE assets the landing page uses (SVGs, portraits, glows, hero photo)
public/video/hero.mp4       # DONE the hero video (v3 cut)
design/tailwind-theme.css   # tokens (already in repo)
```

**Demo state machine.** One run, seven steps (S2's seven steps), a current screen, and a per-screen "variant" (the Figma state). The URL decides the screen; `?state=<name>` forces a variant; a **Demo controls** panel lets a presenter jump to any state and trigger the failure paths. Demo controls are hidden unless `?demo=1` (or press `D`) so judges do not see them by default.

---

## 3. Global rules that apply to every app screen

1. **Header (every app screen S1-S7):** Natashh logo (left). Right: three chips: `Higgsfield credits [N] / 700` (the credit meter, live from the ledger), `Example text and frame` (shown only while fixtures are not final; see section 9), `Replaying a saved run` (gold chip, always shown).
2. **Never present replay as live.** The "Replaying a saved run" chip must be on every app screen and on the home page's final CTA copy.
3. **Nothing is posted.** Keep the "Nothing is posted" lines exactly where the design has them.
4. **Placeholders are literal.** Where the design shows `[N]`, `[HEX]`, `@[handle]`, show exactly that until a real fixture value exists. **Never invent view counts, account names, handles or costs.**
5. **Agent images** are state-matched mascots (see section 5). Position: bottom-right, 320 px wide, cropped at the hips (right edge 14 px past the frame edge, bottom 156 px past the bottom edge, i.e. `x = frameWidth - 306`, `y = frameHeight - 417` in a 573 px tall render). Hide when the viewport is too narrow or when it would overlap content; never shrink it.
6. **Page glows:** soft radial gradients behind every dark screen (not bound to tokens; see section 4).
7. **Desktop first.** Designs are 1440 px wide only. Content width is the frame minus 64 px padding each side. Do the best reasonable layout below 1280 px (stack columns), and flag that it is not designed.
8. **Honest cost.** Anywhere a credit cost appears it is `[N]` until a real per-clip cost is known (it is **not** verified).

---

## 4. Design system (Natashh)

**Do not invent colours, sizes, radii or components.** If something you need is not listed here, in `design/tailwind-theme.css`, or in Figma, stop and ask the owner.

### 4.1 Tokens
`design/tailwind-theme.css` is a Tailwind v4 `@theme` that resets Tailwind's default colours and radii so only Natashh tokens exist. Use it as is.
- Spacing: 4 px base. Allowed steps only: 1 (4), 2 (8), 3 (12), 4 (16), 6 (24), 8 (32), 12 (48), 16 (64), 24 (96), 32 (128). **20 and 28 do not exist.**
- Radii: xs 6, sm 10, md 16, lg 24, xl 36, full 999.
- **Dark mode is the default.** Light mode appears only inside cream panels on the marketing home.

| Role | Tailwind class | Value |
|---|---|---|
| Page background | `bg-canvas` | ink-950 `#0e0e0e` |
| Cards | `bg-surface` | ink-900 `#161513` |
| Raised / inputs / skeletons | `bg-raised` | ink-800 `#201f1c` |
| Primary text | `text-fg` | cream-200 `#f1edd9` |
| Secondary text | `text-fg-secondary` | stone-400 `#b2aa94` |
| Muted text | `text-fg-muted` | stone-500 `#8f8875` |
| Gold text / approved | `text-fg-gold` | gold-400 `#ddbb5c` |
| Accent text | `text-fg-accent` | signal-300 `#d4adff` |
| Positive / negative text | `text-fg-positive` / `text-fg-negative` | `#5fb98a` / `#f0644f` |
| Borders | `border-line`, `border-line-strong`, `border-line-negative` | ink-700 / stone-600 / negative |
| Focus ring | `ring-focus` | signal-500 `#a856ff` |
| Primary button | `bg-action-primary` (hover `-hover`) | cream-200 / cream-300 |
| Accent button | `bg-action-accent` | signal-500 |
| Disabled | `bg-action-disabled` | ink-700 |

**Colour rules.**
- **Purple is a highlight only:** selected chips, small labels/overlines, "Confidence High" badge, the accent button on the marketing home, and low-opacity ambient glows. Never large fills.
- **Gold marks approved / active:** gold outline (`border-gold`) on approved items and active steps, gold chips for "Approved", "Replaying a saved run".
- **Negative (red) outline + text** for failures only.

### 4.2 Type (Natashh "Paragraph 2" styles)
| Use | Font | Size / line height | Notes |
|---|---|---|---|
| Page title (h3) | Space Grotesk Medium | 40 / 44 | tracking -2% |
| Card / section title (h4) | Space Grotesk Medium | 28 / 32 | tracking -1.5% |
| Body | Instrument Sans Regular | 16 / 24 | |
| Body small | Instrument Sans Regular | 14 / 20 | |
| Label | Instrument Sans Medium | 15 / 20 | |
| Label small | Instrument Sans Medium | 13 / 16 | |
| Overline | Instrument Sans SemiBold | 11 / 14 | **uppercase, tracking +12%**, `text-fg-accent` |

Larger Space Grotesk sizes (H2 60/60, H1 88/84, Stat 112, Display 144) exist for the marketing home. **Read exact usage per element from Figma** (Dev Mode / variables). The hero headline and stats use them.

### 4.3 Glows (not variable-bound in Figma, so they are hard-coded here)
Radial ellipses fading to 0, placed absolutely behind content, `pointer-events: none`:
- Gold `#c49a2c` @ 20%, 900x600, at (-290, -160).
- Purple `#a856ff` @ 22%, 1000x800, at (740, 360).
- Bottom gold @ 16%, 900x520, at (-200, pageHeight-600). Bottom purple @ 16%, 900x700, at (800, pageHeight-700).
Marketing home uses 8 page-level glows (18 to 30%) so they cross section edges without seams; cream panels sit on top.

### 4.4 Components to build (map to Natashh components in Figma)
Build once, reuse. Source nodes are on Figma page "Shaz Playground" (`2057:797`).

| Component | Variants / props | Figma node | Notes |
|---|---|---|---|
| `Logo` | Horizontal, cream | set `13500:2584` | |
| `Chip` | tone: Neutral, Accent, Gold, Live; optional dot; text | set `13500:2515` | Disabled chip does **not** exist in the system: use Neutral at reduced opacity and flag it. |
| `Button` | style: Primary, Secondary, Accent, Ghost; state: Default, Hover, Focus, Disabled, Loading; optional arrow; label | set `13500:2501` | **Loading variant shows a spinner and a custom label** (e.g. "Saving your week"). In Figma the Loading variant's label cannot be set by property; build it so the label is always a prop. |
| `Input` | label, helper, value, error | set `13500:2542` | Error text shown below in `text-fg-negative`, border `border-line-negative`. |
| `AgentState` | agent (Nora, Maher, Sara, Adam, Ronnie, Aladdin), state (Idle, Working, Needs your OK, Blocked, Paused, Done) | set `13516:3185` | Renders `public/agents/<agent>-<state>.webp`. See section 5. |
| `Banner` | tone gold / negative; icon (triangle-alert); title; text; 0-2 buttons | custom | 16/24 padding; gold or negative outline; sits above the main content. |
| `Modal` | scrim (bg-canvas @ 72% layer opacity, **page visible behind**), dialog 520 px wide, `bg-raised`, radius xl, border-strong | custom | Used in S2 stop and S6 confirm. |
| `Drawer` | right side over the page | custom | S3 source video. |
| `StepList` / `ActivityRow` | 7 steps; status Done / Working (gold outline) / Waiting (55% opacity) / Saved results | custom | S2. |
| `QueryChip` | text | custom | S2 "What Nora searched". |
| `VideoCard` | vertical thumbnail, views, length, handle, "[N]x account size" | custom | S3. |
| `FormatRow` | label, name, why-this-works, confidence badge, metric, 5 cards | custom | S3. |
| `ConfidenceBadge` | High (accent), Medium, Low (neutral) | custom | |
| `ScoreRow` | label, value out of 10, bar | custom | S5. |
| `ClipPlayer` | still image with play triangle (drawn, **not** the Natashh eye icon), timeline with note markers | custom | S5. |
| `PromptDiff` | added (gold) and removed lines | custom | S5 revised prompt. |
| `CreditMeter` | `[spent] / 700`, from ledger | custom | Header chip; in S5/S2 also beside buttons that spend. |
| `ApprovalItem` | states: pending, approved, skipped, open, editing, swapping, locked | custom | S6. |
| `WeekPanel` | 7 day rows with status chip, count line, note, CTA | custom | S6. |
| `DayCard` | approved / skipped / not decided | custom | S7. |
| `Skeleton` | bars, radius full, `bg-raised` | custom | |
| `ProgressBar` | step counter + bar | custom | S2. |
| `Tabs` | 3 tabs | custom | S4 document panel. |

**Known system gaps (do not paper over):** no disabled chip variant; no real "play" icon (the Natashh "play" is an eye); gradient fills cannot bind to tokens.

---

## 5. Agent images

36 images already in the repo: `public/agents/<agent>-<state>.webp`, 640 px wide (2x of the 320 px display size). Agents: `nora, maher, sara, adam, ronnie, aladdin`. States: `idle, working, needs-ok, blocked, paused, done`. (Source names in Figma: "Needs your OK".)

**State semantics**
- **Idle**: waiting for the user, nothing in flight.
- **Working**: doing a step.
- **Needs your OK**: waiting on a user decision.
- **Blocked**: a failure or something the user must fix.
- **Paused**: stopped, or a limit reached.
- **Done**: finished successfully.

Provide `<AgentState agent="nora" state="blocked" />`. Use `next/image`, `priority` on the first screen, and `alt=""` plus an accessible text status elsewhere (the image is decorative; the state must also be conveyed in text).

---

## 6. Navigation and the journey

```
Home ──Try the preview──▶ S1 Onboarding ──Start my agents──▶ S2 Agents working ──See what is winning──▶
S3 Winning videos ──See scripts and shot list──▶ S4 Scripts and shot list ──Make the test clip──▶
S5 Video review (send, review v1, revise, v2, approve) ──See your week──▶ S6 Approval queue ──Approve N and see my week──▶
S7 Week and export
```
- Back preserves choices (state is kept in the run store).
- "Leave and return" resumes: S2 shows the "Welcome back" state.
- Any screen can be reached from the demo controls.
- The marketing home's "Try the preview" / "See a sample week" lead to S1 (not wired in Figma).

---

## 7. Screen-by-screen specification

For every screen: layout, states with Figma node IDs, copy, behaviour, data. **Copy is draft; nobody has approved it.** All copy below is what the Figma frames show; use it verbatim unless the owner changes it. Read exact spacing and sizes from the Figma frame.

### 7.0 Marketing home (frame `13651:7734`, 1440 x 3405): **ALREADY BUILT, extend, do not rebuild**
**Built in `src/app/page.tsx` and `src/components/landing/*`; it is the app's home route `/` and the first thing a visitor sees.** Build notes, deviations from Figma, what was checked and what was not: [`docs/19-landing-page-build-notes.md`](19-landing-page-build-notes.md). Your jobs here: (a) keep it as the front door; (b) point its CTAs at the real S1 at `/start` (replace the placeholder page, keep the route); (c) reuse `src/components/ui/*` and the `.theme-light` class for the app screens; (d) do the open checks listed in the notes (axe scan, keyboard, reduced motion, Safari/Firefox, Lighthouse, mobile fallback). Do not restyle it without telling the owner. The spec below is what it was built from.
Sections: nav, hero, proof stats, "How it works" (cream panel), team, "You approve" (cream panel), final CTA banner (cream, with agents), footer.
- Chip `For restaurants and cafés`. Headline "Know what works on Instagram and TikTok." / "Post your version this week." Body: "Four AI agents study the videos winning in your sector, write the scripts, direct the shots and plan your week. You approve every video before it goes anywhere." Buttons: `Try the preview` (primary), `See a sample week →` (secondary). Trust row: "Built from real top videos" / "You approve every video" / "Nothing posted without your yes".
- **Hero visual:** the silent 1:1 hero video (section 10) in a card of about 564 x 560. Hero card caption: "Sample week · Café in Dubai" / "Maher studied [N] top videos · 7 ideas ready for your yes".
- Stats (placeholders): `[N] top videos studied`, `[N] winning formats found`, `7 days planned, ready to approve`.
- How it works: "Built from what already works. Approved by you." Four steps: "Find what is winning" (Nora), "Learn why it works" (Maher), "Write and direct" (Sara, Maher), "You say yes" (Adam ranks). Last card has a gold outline.
- Team: "Four agents. One week of content." Role lines as in S1 (below).
- You stay in charge: "Every idea comes with its reasons." + a preview approval card with Approve / Edit / Skip.
- Final CTA (cream banner): Nora and Maher left, Adam and Sara right; "Your team is ready." / "See a saved week for a café in Dubai, then approve it." / accent (purple) button. Purple appears here only on the button.
- Footer: "Video data from Oriane · Made at the Design Hackathon · © 2026 Natashh · Dubai".
- Nav anchors (How it works, Your team, You approve) need to scroll to sections. Not wired in Figma.
- **Not designed:** mobile, disabled states, hover states beyond the Button component.
- Placeholders: every `[N]`; the "15-second breakfast reveal" idea in the preview card is illustrative. Hero photo in some cards is Natashh's sample image, not a chosen café.

### 7.1 S1 Onboarding (8 frames, 1440 x 960; Could not start is 1060)
Layout: header; left a form card; right a "Your four agents" panel (Nora, Maher, Sara, Adam with role lines); Nora mascot + thought bubble bottom right.
Copy: title "Tell us about your place"; intro "Your agents use this to find what is working for places like yours."; label "What kind of place is it?" with chips `Restaurant or café` / `Clinic or salon` / `Gym or wellness` / `Car garage` (helper: "This preview covers restaurants and cafés only."); `City` (helper "For example: Dubai"); "Describe your place in one sentence" (helper "For example: Family-run Lebanese café known for breakfast."); "Where do you post?" chips `Instagram` / `TikTok` / `YouTube Shorts` (YouTube Shorts disabled; helper "We study Instagram and TikTok videos."); button `Start my agents` (loading label "Starting your agents"); note "Nothing is posted without your approval."
Agent role lines: **Nora** "Plans your week and finds what is working." **Maher** "Studies top videos and directs the shots." **Sara** "Writes hooks, captions and scripts." **Adam** "Ranks ideas by what is likely to perform."

| # | State | Node | Behaviour / copy |
|---|---|---|---|
| 1 | First visit (empty) | `13659:15912` | Blank form, restaurant preselected. |
| 2 | Default (filled) | `13648:7586` | Demo prefilled (placeholder "Dubai" and a Jumeirah café sentence). |
| 3 | Error | `13648:7690` | City empty: "Enter your city." No channel: "Choose at least one channel." |
| 4 | All fields need attention | `13659:16026` | Adds "Add one sentence about your place." |
| 5 | Other sector selected | `13659:16132` | Notice "This preview covers restaurants and cafés only. Choose Restaurant or café to start."; **Start disabled**. (Open question: disabling submit is usually discouraged; keep as designed unless the owner changes it.) |
| 6 | Submitting | `13648:7790` | Button Loading. |
| 7 | Could not start | `13659:16240` | "We could not start your agents" / "Nothing was lost. Your answers are saved. Try again in a moment." / Try again. |
| 8 | Starting (success) | `13659:16313` | "Your agents are starting" / "Here is what they know so far. This takes a few seconds." Summary of answers; agents show chip "Getting ready"; button "Opening your agents at work"; then hand off to S2. |

**Nora's thought bubble per state** (draft; bubble 286 px wide, 14 px text, sits above her head, right-aligned, with two small tail circles). She is in the bottom right on **every** S1 state:
| State | Nora | Bubble |
|---|---|---|
| First visit | Idle | "Hi! Tell me about your place. I have a great memory and a lot of notebooks." |
| Default | Needs your OK | "That looks great. Press start whenever you are ready. I will be right here." |
| Error | Blocked | "I need a city and a channel. I am good, but I cannot scout the whole planet." |
| All fields need attention | Blocked | "Three small blanks, zero big problems. You have got this." |
| Other sector | Paused | "Clinics are on my list. For this preview it is cafés only. Deep breath." |
| Submitting | Working | "Sharpening my pencils and starting the search." |
| Could not start | Blocked | "Well, that was not in the plan. Your answers are safe. Try again?" |
| Starting | Done | "We are off! Thumbs up from me." |
Tone: light, never blames the user; the useful error message stays in the form's error text.
**Behaviour:** validate on submit; keep answers on failure; the demo run always succeeds unless a demo control forces "Could not start". Persist answers.
**Not designed:** city autocomplete/invalid city; over-long description; saved draft on leaving; invite-code gate.

### 7.2 S2 Agents working (11 frames, 1440 wide; heights vary)
Layout: title block + progress; left a **7-step list**; right "Your four agents" with status chips; a "What Nora searched" panel with query chips. Mascot bottom right (state-matched).
Common copy: overline "YOUR AGENTS AT WORK"; title "Your agents are on it"; intro "Nora, Maher, Sara and Adam are working through your week. Nothing goes live without your approval."; progress "Step 4 of 7" / "About 40 seconds left" (a guess, not measured); a **Stop run** button.
Steps: 1 "Searching Oriane for winning videos"; 2 "Picking the real winners"; 3 "Studying hooks, shots and pacing"; 4 "Writing the Pattern Report"; 5 "Writing hooks, captions and scripts"; 6 "Directing the shots and a test clip"; 7 "Ranking ideas for your week". Step status: Done / Working (gold outline) / Waiting (55% opacity) / Saved results.
Searches panel: "What Nora searched"; "Found [N] videos · kept [N] winners"; four query chips (**made-up examples**, e.g. Dubai café breakfast reels; replace with Maher's real queries when captured).

| # | State | Node | Mascot | Behaviour / copy |
|---|---|---|---|---|
| 1 | Starting | `13661:16144` | Nora Working | "Your agents are starting" / "Nora is searching first. Your other agents join in as soon as she has results." / "About 90 seconds left" / "Queries appear here as Nora runs them." Step 1 only. |
| 2 | Working | `13657:15533` | Nora Working | Steps 1-3 done, step 4 working, 5-7 waiting. Nora done, Maher working. |
| 3 | Step open | `13661:16364` | Maher Working | Step 4 expanded: "Maher compares hooks, shot length and on-screen text across the winning videos, then notes what they share. He marks how sure he is about each pattern." Tags: `Reason`, `Tool · Oriane frames`, `Sources · [N] videos`; link "Open the winning videos →". |
| 4 | Stop confirm | `13661:17345` | none | Modal "Stop your agents?" / "Your agents will stop after the step they are on. Everything they have finished is kept." / `Keep going`, `Stop run`. |
| 5 | Stopped | `13661:17589` | Nora Paused | "You stopped your agents" / "Your finished steps are kept. Resume where you left off, or start again with new answers." / `Resume`, `Start over`. |
| 6 | Welcome back | `13661:17826` | Nora Idle | "Welcome back" / "Your agents kept working while you were away." Agents on step 6. |
| 7 | Few videos found | `13661:16610` | Nora Needs your OK | Run paused. "One quick decision" / "Nora found fewer videos than usual. Choose how to go on." / "Only [N] videos matched" / "Your agents can still write your plan, but with fewer examples. Maher will mark his confidence as low." / `Continue with [N] videos`, `Broaden the search`. |
| 8 | Oriane unreachable | `13657:15762` | Nora Blocked | Gold banner "We could not reach Oriane" / "Your agents are using saved results from a past run. You can try Oriane again." / `Try Oriane again`. Step 1 reads "Saved results" with note "Oriane did not respond · using saved results". |
| 9 | Agent failed | `13661:16856` | Maher Blocked | "One step needs you" / "Maher could not make the test clip" / "Kling did not return a clip. Your shot list is safe." / `Try again`, `Continue without the clip`. |
| 10 | Credit limit reached | `13661:17104` | Maher Paused | "You have used all 700 Higgsfield credits" / "Maher will finish the shot list and prompts, but he cannot make a new clip. Your agents carry on." Credit chip `700 / 700`. |
| 11 | All done | `13657:16000` | Nora Done | Progress full. "Your week is ready" / "Your agents found what is working and drafted your plan. Next, see the videos behind it." / `See what is winning` -> S3. |

**Behaviour:** in replay, step progress advances on timers (about 90 s total; make it configurable and fast-forwardable with the demo control). "Try Oriane again" restarts the replay. "Stop run" opens the modal. Persist progress for "Welcome back".
**Not designed:** one agent failing before step 6; Oriane returning zero videos (S3 has its own empty state); offline.

### 7.3 S3 Winning videos (6 frames, 1440 wide)
Layout: header; title block + filter chips; **format rows** (each: label, name, why-this-works, confidence badge, metric, a row of 5 vertical `VideoCard`s). Primary CTA at the end; right-side source **Drawer** when a video is opened.
Copy: overline "WHAT IS WINNING"; title "What is winning in Dubai cafés"; subtitle "Maher studied [N] videos and grouped the winners into 4 formats. Open any video to see why he picked it."; filters `Dubai cafés`, `Instagram`, `TikTok`, `Last 90 days`; "Sorted by views against account size". Format row: "FORMAT [n] · [N] VIDEOS", name, "WHY THIS WORKS" + one sentence, confidence badge, "[N]× views vs followers". Placeholder format names (mine, **not** from Oriane): "Dish reveal in one shot", "Behind the counter", "Order with me (POV)", "Café walk-through". Video card: "[N]K views", "[N]s", "@[handle]", "[N]× account size". Header chip `Sample thumbnails` while thumbnails are placeholders.
Primary CTA `See scripts and shot list` (-> S4); secondary `Broaden the search`.

| # | State | Node | Notes |
|---|---|---|---|
| 1 | Loading | `13664:17177` | "Grouping the winners"; three skeleton format rows. |
| 2 | Success | `13664:17274` | Four formats, five videos each, confidence per format. |
| 3 | Source video open | `13664:17561` | Drawer: "SOURCE VIDEO"; Views / Likes / Views vs followers / Length; "WHY MAHER PICKED IT"; "FIRST 3 SECONDS"; chips "Transcript: yes", "Frames: not available (older than 90 days)"; buttons `Use as a reference`, `Open on Instagram`. |
| 4 | Thin data | `13664:17898` | Banner "One format has little data" / "Café walk-through is based on [N] videos. Maher marks it low confidence, so treat it as a guess."; last format shows 2 videos; badge "Low confidence · only [N] videos". |
| 5 | No results | `13664:18166` | "No videos matched this search" / "Oriane found nothing for Dubai cafés on Instagram and TikTok in the last 90 days. Try another channel or a wider area." / `Broaden the search`, `Change my answers`; Nora Blocked inside the card. |
| 6 | Could not load | `13664:18218` | "We could not load the videos" / "Oriane did not respond" / "Use the saved results from a past run, or try again." / "Your agents' work is safe." / `Use saved results`, `Try again`; Nora Blocked in the card. |

**Why the drawer says what data exists:** Oriane's limits (from Maher's brief, **unverified against Oriane docs**): only profiles with 5,000+ followers are indexed; transcripts only for videos with 5,000+ views; frames/visual similarity only for 20,000+ views in the last ~90 days. Reflect these in drawer chips and the "thin data" state.
**Thumbnails:** no real thumbnails exist yet. Use a clearly labelled placeholder (the Natashh Saffron Kitchen sample crop is what Figma uses). The same dish appearing on every card is expected in the placeholder state.
**Not designed:** selecting several videos as references; a confirmation after "Use as a reference"; a platform missing from a format; right-to-left layout; long handles in the drawer.

### 7.4 S4 Scripts and shot list (7 frames, 1440 wide)
Layout (Jasper-style): **chat panel 420 px on the left** (Nora, Sara, Maher messages + an "Ask for a change" input) and a **document panel 860 px on the right** with three tabs: *Hooks and captions*, *Shot list*, *Visual direction*.
Copy: overline "SCRIPTS AND SHOT LIST"; title "Scripts and shot list for Dish reveal in one shot"; subtitle "Sara writes the hooks and captions. Maher writes the shot list and visual direction. Each line cites the winning videos it comes from." Writing state: "Your agents are writing" / "Sara and Maher are working from the winning videos. This takes a few seconds."
Chat (example): Nora "Handing over 4 formats from [N] videos. Starting with Dish reveal in one shot."; Sara "I wrote 3 hooks, each with a script and a caption. Hook A follows the pattern from [N] winning videos."; Maher "I wrote a 6-shot list for 15 seconds. Shot 3 is the riskiest to generate, because it needs steam to look right." Input: label "Ask for a change", helper "Sara and Maher update the draft", example "For example: make hook B shorter".
Hook card: "HOOK A", status "Ready", source chip "Based on [N] videos in [format]", buttons `Edit`, `Use this hook`.
Shot list table columns: `#`, `TIME`, `SHOT`, `MOVEMENT`, `WHAT HAPPENS`, `SOURCE`; chips "6 shots", "15 seconds", "9:16 vertical", "Shot 3 is the riskiest to generate". "WHY THIS ORDER": "The dish appears in the first second, as in [N] of the winning videos. Text is added in the edit, not generated in the clip, because generated text is often garbled."
Visual direction sections: LIGHT, LENSES AND CAMERA, LOOK AND SOUND, ON-SCREEN TEXT; palette swatches empty with `[HEX]` (no look chosen).
Next step: button `Make the test clip` with chip "Estimate: [N] of 700 credits" and "Maher shows the prompt and the cost before anything is sent."

| # | State | Node | Notes |
|---|---|---|---|
| 1 | Writing | `13665:17485` | Sara writing, Maher waiting, skeleton cards. |
| 2 | Maher still writing | `13665:17580` | Hooks ready; shot list in progress. |
| 3 | Hooks and captions | `13665:17718` | 3 hook cards. |
| 4 | Shot list | `13665:17860` | 6 shots, shot 3 flagged. |
| 5 | Visual direction | `13665:18023` | Palette placeholders etc. |
| 6 | Change requested | `13665:18135` | User line "Make hook B shorter and use less text on screen."; hook B dimmed "Updating". |
| 7 | Could not write | `13665:18278` | "Maher could not write the shot list" / "The request did not finish. Your hooks and captions are kept." / `Try again`, `Continue with the hooks only` / "WHAT HAPPENS NEXT: With the hooks only, the plan can still be approved, but there will be no test clip." Maher: "I could not write the shot list. Your hooks are safe, and nothing was sent to Kling." Failure cause **not confirmed**. |

**All hook, script and shot text in the Figma frames is example text written by the design side**, not from Oriane, Sara or Maher. Show the `Example text` header chip until real fixtures replace it.
**Not designed:** inline hook editing (the Edit button has no state); confirm after "Use this hook"; switching format; long scripts; Arabic or mixed-language captions; a request the agents cannot do; Sara failing alone.

### 7.5 S5 Video review and QC (9 frames, 1440 wide)
Layout (Frame.io / Vimeo style): left a **clip player** with a timeline and note markers; right the prompt, scores, notes and verdict. Costs always sit beside the button that spends them.
Header title example: "Shot 3 · Overhead sauce pour". **The "video" is a still with a drawn play triangle**; no Kling clip exists in the design. Header chip "Example text and frame".

| # | State | Node | Mascot | Copy / behaviour |
|---|---|---|---|---|
| 1 | Ready to send | `13667:17847` | Maher Needs your OK | "Maher wrote the prompt. Nothing is sent to Kling until you approve." / "This test clip uses about [N] of your 700 credits. You would have about [N] left for one regeneration." / `Send to Kling`, `Edit the prompt`. |
| 2 | Generating v1 | `13667:17920` | Maher Working | Progress bar; prompt shown; `Cancel`. |
| 3 | Review of v1 | `13667:17987` | none | "Maher watched the clip frame by frame. Here is what he found." / "Good start, but the steam fails." 7 scores out of 10: Matches the shot list, Framing and safe zones, Camera movement, Light and colour, Same dish across frames, AI artefacts (steam, hands), Hook in the first 3 seconds. 3 timestamped notes (e.g. "00:03.4–00:04.1 Problem: The steam disappears between frames, so the dish looks flat."). Verdict "MAHER SAYS · Regenerate: The steam is the main fault and a new prompt should fix it. Maher would change the prompt, not the shot list." Buttons `Regenerate · about [N] credits`, `Approve anyway`, `Fix in edit`. |
| 4 | Revised prompt | `13667:18123` | Maher Needs your OK | "Maher rewrote the prompt. Check what changed before you spend credits." Added/Removed lines (diff). "This regeneration uses about [N] credits. You would have about [N] of 700 left. After this there is room for [N] more." / `Regenerate as v2 · about [N] credits`, `Edit the prompt`, `Keep v1`. |
| 5 | Generating v2 | `13667:18210` | Maher Working | v1 kept for comparison. |
| 6 | Compare v1 and v2 | `13667:18280` | Maher Needs your OK | Side by side; "Version 2 fixes the steam and the spoon. One minor note stays: the plate edge is close to the caption area, which the edit can handle." / `Approve v2`, `Keep v1`, `Regenerate again`. Shows key scores only. |
| 7 | Approved | `13667:18380` | Maher Done | "Version 2 approved" / "Maher's notes and the prompt are saved with the clip." / `See your week` (-> S6), `Make another clip`. |
| 8 | Kling did not return a clip | `13667:18482` | Maher Blocked | "Kling did not return a clip" / "The request ended without a video. Credits used for this attempt: [N]. Cause not confirmed." / `Try again`, `Continue without the clip`. |
| 9 | Credit limit reached | `13667:18565` | none | "You have used all 700 Higgsfield credits" / "Maher cannot make another clip. You can approve version 1 or fix the steam in the edit." / "Regenerate not available" / `Fix in edit`, `Approve anyway`, `Regenerate` (disabled). |

**Behaviour:** spending is always a separate explicit step. Maher recommends (Regenerate / Approve v2); **the user decides**. The credit meter updates from the ledger and **blocks** generation at 700 (state 9). Maher's real rubric weighting and whether an overall score is shown are undecided (`Overall [n] / 10` is a placeholder).
**Not designed:** playing/pausing/scrubbing the clip; zooming into one frame; a third version; editing the prompt; a note filter; v2's full scores and notes in the compare frame.
**Real clips:** the hero video's clips are real Kling output but are *not* of this shawarma/café example; do not present them as S5's clip.

### 7.6 S6 Approval queue (9 frames, 1440 wide) **P0**
This is the human-in-the-loop moment and the product.
Layout: title block; list of **7 idea cards** (Mon-Sun, left, 836 px) and a right-hand **"Your 7 days" panel**.
Copy: overline "YOUR WEEK"; title "Approve your week"; subtitle "Adam ranked these [N] ideas from what is winning. Approve, edit or skip each one. Nothing is posted."
Idea card: day + time (e.g. Mon 08:00), hook, one-line why (cites `[N]`), chips: format (Reel / TikTok / Shorts), `Source @[handle]`, `Confidence High|Medium|Low`; buttons `Approve` (primary), `Edit` (secondary), `Skip` (ghost).
Example ideas (design-side text, not data): Mon 08:00 Reel "The 15-second breakfast reveal"; Tue 12:30 TikTok "What the barista sees at 7am"; Wed 08:00 Reel "Three ways to order the same breakfast"; Thu 18:00 Shorts "Plating in ten seconds"; Fri 09:00 Reel "The dish regulars order without looking"; Sat 10:00 TikTok "Brunch table set-up, sped up"; Sun 17:00 Reel "The last slice of the week".
Card states: **approved** (gold outline, `Approved` chip, `Undo`); **skipped** (60% opacity, `Skipped` chip, `Restore`, `Another idea`); **open**; **editing**; **swapping**; **locked** (during save, buttons disabled).
"Your 7 days" panel: a row per day with a status chip (`To decide` / `Approved` / `Skipped` / `New idea coming`); count line "N approved · N skipped · N to decide"; note "Nothing is posted. Approved ideas go into your week, and you export it on the next screen."; CTA `Approve N and see my week` (when 0 approved: disabled `Approve and see my week`; when saving: Loading "Saving your week").

| # | State | Node | Mascot | Notes |
|---|---|---|---|---|
| 1 | Default | `13674:18161` | Adam Needs your OK | All 7 pending. |
| 2 | Idea open | `13674:18439` | (per Figma) | Wed expanded: "WHY ADAM RANKED THIS THIRD": "Adam compared [N] ordering-format videos from accounts of a similar size. They kept viewers longer than plain plate shots and held up across Instagram and TikTok. Confidence is medium because only [N] videos had full frame data." Then "SOURCE VIDEOS" (`@[handle] · [N]x`) and "MAHER'S SHOT LIST" (`[N] shots`, `[N] seconds`, `Kling 3.0`). |
| 3 | Editing a hook | `13674:18743` | (per Figma) | Tue card turns into an editor: field "Hook" with the current text, hint "Sara rewrites the script to match your change.", buttons `Save change`, `Cancel`. |
| 4 | Partly decided | `13674:19015` | Adam Needs your OK | Mon, Tue, Thu approved; Wed skipped; Fri-Sun pending. CTA "Approve 3 and see my week". |
| 5 | All skipped | `13674:19284` | (per Figma) | Banner-style empty message "You skipped every idea" / "Nothing will be scheduled this week. Restore them, or ask Adam for a fresh set." / `Restore all`, `Ask for a new week`. All cards in skipped state. |
| 6 | Confirm | `13675:18726` | Adam | Modal "Approve 3 ideas?" / "Mon, Tue and Thu go into your week. Wed is skipped and 3 are still undecided, so they stay out. Nothing is posted." / `Approve and see my week`, `Keep deciding`. Scrim shows the page behind. |
| 7 | Saving | `13675:19006` | Nora Working | Gold banner "Saving your week" / "Please keep this page open. Nothing is posted."; cards locked; CTA Loading "Saving your week". |
| 8 | Could not save | `13675:19285` | Nora Blocked | Red banner "We could not save your week" / "Your choices are kept on this page. Check your connection and try again." / `Try again`. |
| 9 | Another idea | `13675:19566` | Sara Working | Wed is a swapping card: two skeleton bars, chip "Sara is writing another idea", `Cancel`; the side panel row reads `New idea coming`. |

**Behaviour:** Approve / Skip are per card and reversible (Undo / Restore). "Another idea" swaps in a new idea from a fixture queue (`replacementIdeas`) after a short delay. Confirm modal appears when some ideas are undecided. State persists. The Confirm CTA goes to S7.

### 7.7 S7 Week and export (6 frames, 1440 x 1040)
Layout: title; optional banner; a **7-column week grid** of `DayCard`s; an **export panel** below. Mascot bottom right.
Copy: overline "YOUR WEEK"; title "Your week is approved"; subtitle "3 ideas are in your week. Nothing has been posted." Day card (approved): day, time, format chip, hook, and a chip `Clip approved` (gold, with dot) or `No clip yet`. Skipped/undecided days are dimmed: "Skipped" or "Not decided" and "Not in your week." Export panel: "Take your week with you" / "You get a PDF to share and a CSV for your own calendar. Nothing is posted for you." / `Export my week →`, `Copy to my calendar`.

| # | State | Node | Mascot | Notes |
|---|---|---|---|---|
| 1 | Approved | `13677:19162` | Nora Done | Mon (clip approved), Tue and Thu (no clip yet) approved; Wed skipped; Fri-Sun not decided. |
| 2 | Clips missing | `13677:19261` | Maher Needs your OK | Gold banner "Only 1 of 3 ideas has a video clip" / "Maher can make the other 2 with Kling 3.0 for about [N] credits. You would have about [N] of 700 left." / `Ask Maher for 2 clips`, `Skip clips`. |
| 3 | Exporting | `13677:19375` | Nora Working | Primary Loading "Preparing your files"; `Copy to my calendar` disabled. |
| 4 | Export ready | `13677:19476` | Nora Done | Banner "Your files are ready" / "Download them below. They stay available on this page for [N] days." File rows: `natashh-week.pdf` ("To share with your team · [N] KB"), `natashh-week.csv` ("For your own calendar · [N] KB"), each with `Download`. Note "Nothing was posted. You decide when and where each idea goes live." |
| 5 | Export failed | `13677:19585` | Nora Blocked | Red banner "We could not make your files" / "Your week is saved. Try again in a moment." / `Try again`. |
| 6 | Nothing approved | `13677:19696` | Nora Idle | Title "Your week is empty" / "You have not approved any ideas yet." Empty state: "No approved ideas yet" / "Approve at least one idea and it appears here as a day in your week." / `Back to your ideas`. |

**Behaviour:** export generates a **real** PDF (printable view or a library such as `@react-pdf/renderer`) and **real** CSV client-side from the approved week. Content comes from the fixtures. **File names and content must make clear nothing was posted.** "Copy to my calendar" copies CSV/ICS text to the clipboard (decide with the owner: ICS is not designed). "Ask Maher for 2 clips" is a replay: show a short working state then mark the clips as approved, but do **not** deduct credits in the ledger unless the fixture says so.

---

## 8. Mobbin patterns behind the design (for context, not for copying)
Full notes in `docs/02-mobbin-research.md`. One-liners: onboarding = one question per screen with progress (Buffer, Hootsuite, Assembly); agents working = step counter + run timeline (Rox, Browserbase, Relevance AI); winning-video board = rows of thumbnails (Runway, Whop, Loom); agent output = chat-left, document-right (Jasper); approval queue = Approve/Dismiss/Edit/Generate New with reasoning shown (Wix AI Marketing Agent, AirOps, Canva); calendar (Klaviyo, Canva); QC = player with timestamped comments (Frame.io, Vimeo); generate/regenerate with credit cost on the button (Arcade, Grok, Magnific). Mobbin has no TikTok/Instagram trend board, so S3 is assembled from nearby patterns. **The 26 Mobbin screenshots are not in the repo** (third-party images); do not add them.

---

## 9. Data: saved responses (fixtures)

Contract and run order: `fixtures/README.md` (12 files, `00` to `11`, plus `credit-ledger.json`). **Most real fixtures have not been captured yet.** To make the app run end-to-end now:

1. **Seed example fixtures** that reproduce exactly the content shown in the Figma frames (the example hooks, ideas, shots, scores, `[N]` placeholders). Mark them `"status": "example"`.
2. While any fixture used on a screen is `example` or `pending`, show the header chip `Example text and frame` (S4, S5, S6, S7) or `Sample thumbnails` (S3). When it is `final`, hide the chip.
3. Keep the loader typed (Zod). Swapping a seed file for a real capture must need **no code change**.

**Envelope (every file):**
```ts
type Fixture<T> = {
  step: number;                 // 0..11
  agent: "nora" | "maher" | "sara" | "adam" | "user";
  status: "pending" | "example" | "final";
  produced_at: string | null;   // ISO date
  inputs: string[];             // names of fixture files used
  output: T;
  sources: { id?: string; url?: string; label?: string }[]; // Oriane item ids / URLs
  notes?: string;
};
```

**Per file (proposed shapes; adjust but keep the envelope):**
| File | `output` should contain |
|---|---|
| `00-onboarding.json` | `{ sector, city, description, channels[] }` |
| `01-oriane-queries.json` | `queries[]: { text, totalCount, items[]: { id, handle, platform, views, followers, length_s, caption?, thumbnail?, url? } }` |
| `02-pattern-report.json` | Maher's report: `{ hookTypes[], avgShotLengthS, pacing, framing, textOverlays, audio, lengthS, cta, confidence }` |
| `03-formats.json` | `formats[]: { id, name, why, confidence, metricX, videoIds[] }` |
| `04-scripts.json` | `formats[]: { formatId, hooks[]: { id, label, text, script, caption, basedOn: videoIds[] } }` |
| `05-shotlist-and-bible.json` | `{ shots[]: { n, timeS, shot, movement, happens, sourceIds[] , risky? }, visual: { light, lenses, look, sound, onScreenText, palette[] } }` |
| `06-kling-handoff.json` | `{ shots[]: { n, prompt, references[], durationS, aspect, resolution } }` |
| `07-generation-v1.json` | `{ prompt, creditsEstimated, creditsActual, clip: "assets/..mp4", poster }` |
| `08-qc-report-v1.json` | `{ scores: { label, value }[], notes: { t0, t1, kind, text }[], verdict: "approve"\|"regenerate"\|"fix-in-edit", reason }` |
| `09-generation-v2.json` | same as 07 plus `diff: { added[], removed[] }` |
| `10-ranking.json` | `ideas[]: { id, day, time, format, hook, why, confidence, sourceIds[] , shotCount?, durationS?}` and `replacementIdeas[]` |
| `11-weekly-plan.json` | the 7-day plan items for S6/S7 |

**Credit ledger `credit-ledger.json`:** `{ cap: 700, spent: number, entries: { when, what, model: "kling-3.0", estimated, actual }[] }`. The header meter shows `spent / 700`. **At `spent >= cap`, disable generation, show S2 state 10 and S5 state 9.** Reserve ~100 credits for one final regeneration. **Known real number:** the hero video work spent **64** credits so far (balance 2,754.66 -> 2,690.66). Per-clip cost is **not verified**, so show `[N]` for costs and a literal spent value only if it comes from the ledger file. Ask the owner for the ledger's real starting value.

**No fabrication.** Real view counts, handles, account names and thumbnails come only from a captured Oriane run. Until then they show as `[N]`, `@[handle]`, and a labelled placeholder image.

**Oriane facts (partly verified):** natural-language video search over Instagram and TikTok. Billing per returned item; constraints above. API shape, auth, rate limits and terms of use for displaying thumbnails are **not confirmed**. The app never calls it.

---

## 10. Hero video (marketing home)
- Files: **`hero-video/hero_cut_v3_intro.mp4` is the current cut** (intro scene introducing the four agents, then on-screen text); `hero_cut_v2_supers.mp4` is the same without the intro; `hero_rough_cut_v1.mp4` has no text; nine source clips in `hero-video/clips/`. Copy the chosen file into `public/video/`.
- **Spec (v3):** silent, 1:1, 1080x1080, 29.71 s, 24 fps, h264, 12 MB. (v2 is 26.96 s.) Shown in the hero card (about 564 x 560 px).
- **Behaviour:** autoplay, muted, loop, `playsinline`, `preload="metadata"`; a poster frame (extract one, e.g. shot 9); reduced-motion fallback = static poster; pause when off-screen. It is a rough cut: there is no loop blend, so a hard cut from the last frame to the first is expected until a loop is made.
- **Story (supers):** Intro ("Meet your AI team": Nora, Maher, Sara, Adam with one-line roles) -> Hook ("Stop guessing what to post") -> Find (Nora scans, Ronnie sorts) -> Understand (Maher analyses, Adam picks winners) -> Create (Sara hooks, Maher storyboards, you edit the prompt) -> Ship (Kling makes it, you approve, you post it, brand close "Natashh. Your AI team. Supervised by humans."). Full table in `docs/14-hero-video-qc-and-cut.md`.
- **The views ticker in the last 3 seconds is a scripted count captioned "Illustrative count". It is not data.** Do not present it as live or real.
- **Known video flaws:** supers use Arial Bold stand-ins (not the brand fonts); a few overlaps; shot 4 has tiny garbled text on card thumbnails; not QC-approved by Maher; supers are unchecked at 564 px (sublines shrink to about 16 px).
- Open: shot 2 credits Ronnie but the product plan gives compiling to Nora.

---

## 11. Content and honesty rules (non-negotiable)
1. Never claim data is live. "Replaying a saved run" is always visible.
2. No invented numbers, handles, costs or results. Use `[N]` / `@[handle]`.
3. The app **never posts** anything. Keep every "Nothing is posted" line.
4. Overlay text is added in the edit, not generated inside AI video (generated text is unreliable). Say so where the design does (S4).
5. Scripts borrow structure and pattern from winning videos; they never copy a creator's video. (Planned on-screen statement; wording not yet decided.)
6. No real-person likenesses in generated video; the agents are illustrated characters.
7. Do not put real client data, Natashh pricing or invite codes anywhere.
8. Nothing here is tested with users or approved. Do not add copy such as "tested", "accessible" or "ready to ship".

---

## 12. Accessibility, responsiveness, performance

**Not designed or checked yet, so you must handle and report:**
- **Contrast:** dimmed states (55% waiting steps, 60% skipped cards, disabled buttons, muted text on dark surfaces, small chips, the failed-step red) **may fail WCAG AA**. Measure with axe or a contrast tool, list failures, and propose token-safe fixes. **Do not change tokens silently.**
- **Focus:** visible `ring-focus` on every interactive element; logical tab order; modals trap focus, close on Escape, and return focus; the drawer behaves the same.
- **Keyboard:** every action reachable by keyboard (Approve/Edit/Skip, Undo/Restore, tabs, drawer, demo controls).
- **Screen readers:** agent images are decorative with a text status beside them; progress ("Step 4 of 7") and status changes announced via `aria-live="polite"`; error messages tied to inputs (`aria-describedby`, `aria-invalid`); buttons have real labels (never "OK"/"Submit").
- **Video:** muted autoplay with a pause control; respect `prefers-reduced-motion`; the hero supers carry the meaning, so provide an equivalent text description near the video.
- **Responsive:** designs are 1440 wide desktop only. Make <1280 px stack sensibly and flag it as not designed. No mobile layouts exist.
- **Performance:** lazy-load below the fold, use `next/image`, keep the home page under a sensible weight, and do not autoload all nine hero clips (only the single cut).
- **Right-to-left / Arabic:** not designed. Use logical CSS properties where easy so it is not blocked later.

---

## 13. Out of scope
Live Oriane/Kling/Claude calls; auth/accounts/payments; real posting; mobile layouts; analytics; the other three sectors (clinic/salon, gym, garage; the preview covers restaurants and cafés only); the invite-code gate; city autocomplete; Arabic/RTL; any custom domain or email.

---

## 14. Build plan and acceptance

**Milestones**
1. **Scaffold and landing page are DONE** (Next.js + TS + Tailwind v4 + tokens + fonts + the home page). Remaining: app shell with header chips, run store, demo controls, fixture loaders and seed example fixtures, credit ledger. Deploy a preview to Vercel (the landing page should be live first).
2. Components from section 4.4 with a simple `/dev/components` page showing every state.
3. Home page: **done**. Verify it on the Vercel preview (hero video, fonts, anchors), then link its CTAs to S1.
4. S1 -> S2 -> S3 (P0 path).
5. S6 -> S7 (approve and export), then S5, then S4.
6. Failure and edge states, accessibility pass (axe + manual keyboard), Playwright tests, README for running locally and deploying.

**Acceptance checklist**
- [ ] Every Figma frame in section 7 exists as a reachable state, matching layout, tokens and copy (pixel-close at 1440 wide).
- [ ] Happy path Home -> S1 -> S2 -> S3 -> S4 -> S5 -> S6 -> S7 works end to end with no network.
- [ ] Every failure path is reachable with the demo controls (S1 could not start, S2 Oriane unreachable / agent failed / credit limit, S3 no results / could not load, S4 could not write, S5 Kling no clip / credit limit, S6 could not save, S7 export failed).
- [ ] "Replaying a saved run" chip on every app screen; `Example text and frame` chip while fixtures are not final.
- [ ] No invented data: all numbers are `[N]` or come from `final` fixtures.
- [ ] Credit meter reads the ledger and blocks generation at 700.
- [ ] S7 exports a real PDF and CSV from the approved week; both say nothing was posted.
- [ ] Hero video behaves as in section 10.
- [ ] No console errors; Lighthouse accessibility score reported; list of contrast failures delivered.
- [ ] Deployed to Vercel (preview URL) and the README explains env (none required), run, build and deploy.

**What to report back to the owner when done:** the preview URL; any frame you could not match and why; every place you had to guess; the contrast/a11y findings; anything in this brief that was wrong or contradictory.

---

## 15. Open decisions for the owner (ask, don't decide)
1. Product name and logo (and whether Natashh branding shows in the pitch).
2. Which restaurant/café is the demo business.
3. How the app reaches Maher's outputs: saved files (recommended and assumed here) vs a live call.
4. Keep the "Replaying a saved run" chip in the pitch?
5. Keep the disabled Start button in S1's other-sector state?
6. Should a stopped run keep showing spent Higgsfield credits?
7. Should Nora speak in thought bubbles beyond S1? Does humour suit error states?
8. Shot 2 of the hero video: Ronnie or Nora as the "compiler"?
9. ICS export for "Copy to my calendar", or CSV text only?
10. Real Kling per-clip credit cost (unverified) and the ledger's starting value.
11. Wording for the "we borrow structure, we never copy a creator's video" statement.

---

## 16. Where everything is

| Path | What |
|---|---|
| `README.md` | Repo overview. |
| `docs/01-plan-natashh-x-oriane.md` | Plan, agent roles, Maher's scope, risks, decisions. |
| `docs/02-mobbin-research.md` | Mobbin patterns per screen. |
| `docs/03-flow-and-screens-to-design.md` | Flow, branches, screen priority, states. |
| `docs/04-design-system-rules.md` | **Superseded** (earlier Tailwind-default plan). Use section 4 of this brief and `design/tailwind-theme.css`. |
| `docs/05` to `docs/11` | Per-screen copy and build notes (S1 to S5, home, S1/S2 full states). |
| `docs/12`, `docs/13-hero-video-maher-handoff.*` | Hero video prompts and Maher's handoff. |
| `docs/13-agent-state-mascots.md` | Mascot placement and proportions. |
| `docs/14-hero-video-qc-and-cut.md` | Hero video generation log, QC notes, supers copy. |
| `docs/15-devin-build-brief.md` | Earlier short brief (this file supersedes it). |
| `docs/19-landing-page-build-notes.md` | **The built landing page**: what is where, deviations from Figma, what was verified and what was not. |
| `src/` | **The app.** `src/app/page.tsx` is the landing page (done); `src/app/start/page.tsx` is a placeholder for S1. |
| `public/landing/`, `public/video/hero.mp4` | Assets the landing page uses. |
| `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs` | Next.js 16 + Tailwind v4 project files. |
| `fixtures/README.md` | Saved-response contract. |
| `design/screens/` | 57 WebP renders of every Figma frame with node ids (visual reference; Figma still wins). |
| `docs/17-s6-s7-copy-and-build.md` | S6 and S7 notes (copied from sections 7.6 and 7.7). |
| `docs/18-agents-skills-and-connections.md` | Where the agent files live, each agent's skills and connections, and the gaps. |
| `agents/` | Sanitised snapshot of the six agent profiles (SOUL, skills, manifest). Definitions only; the app never calls them. |
| `.env.example` | The only env var names the app might read. No values. Demo needs none. |
| `design/tailwind-theme.css` | Natashh tokens. |
| `public/agents/` | 36 agent images. |
| `hero-video/` | Hero cuts, clips, ffmpeg filter graphs. |

Where this brief and a Figma frame disagree, **Figma wins for visuals; this brief wins for behaviour and honesty rules.** Flag every disagreement.

---

## 17. Agent files, skills and connections (added after the first push)

- The agents' definitions are in `agents/<name>/` (SOUL, skills, `agent.json`). **The app does not run them.** It plays `fixtures/`. Do not build agent calls, an Oriane client or a Higgsfield client into the demo.
- Which agent produces which fixture is in each `agent.json` (`fixtures_produced`) and in `fixtures/README.md`. Use it to pick the right mascot and label on each screen.
- **Agents were equipped on 2026-12-12** (Nora: Oriane skill and connection; Sara: short-form hooks; Adam: a new draft ranking skill; see `docs/18`). None of it has been run end to end. Label outputs by the agent that actually produced the file, and keep the `Example text and frame` chip while a fixture is `example`.
- Secrets: only names appear in the repo (`.env.example`). Never commit a key. Higgsfield uses OAuth in the MCP client and needs no key in the app.
- `design/screens/` has renders of every state, so you can compare your build without Figma access. Figma wins on any difference.
