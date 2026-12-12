# Get-the-feeds

Hackathon project: Natashh's AI agent team turns Instagram and TikTok trend data (Oriane) into a week of approved short-video content for a restaurant or café.

**Working desktop replay demo:** Next.js App Router, TypeScript, Tailwind v4 and Natashh tokens. No API keys, backend, accounts, analytics or live agent calls. Nothing is posted.

## Run the app

Requires Node 22 and npm. No environment variables are needed.

```sh
npm install
npm run dev
# http://localhost:3000
```

Production: `npm run build && npm start`. Checks: `npm test`, `npm run lint`, `npm run typecheck` (run build first to generate route types).

Deploy to Vercel by importing this repository and selecting the Next.js preset; the defaults (`npm run build`) work. No environment variables are required. A Vercel account/project connection is needed to produce a Vercel-hosted preview.

## Presenter guide

Wait for **Ready for offline replay** after one online visit. All eight pages, scripts, local fonts, images and the hero film are cached. Navigation needs no route fetch, and disconnected refresh uses the cached pages. PDF exports embed a local OFL font and preserve Arabic and accented Latin hooks.
Home → `/start` → `/run` → `/videos` → `/scripts` → `/review` → `/approve` → `/week`.

- Press **D**, or append `?demo=1`, for the flow, state and replay-speed controls. Inputs ignore D so typing does not open the controls.
- Every designed state has a stable URL: e.g. `/run?demo=1&state=oriane-unreachable`, `/review?state=credit-limit-reached`, `/approve?state=partly-decided`, `/week?state=export-failed`. The registry in `lib/config.ts` contains all 57 targets including Home.
- A forced state is a presentation scenario. Changes are persisted when acted on; selecting another scenario reloads its example starting state. Ordinary navigation preserves the real run.
- Replay takes 90 seconds by default. Use the speed selector or **Fast-forward saved replay** for a shorter presentation. Stop/Resume retains the completed steps.
- Onboarding, step progress, reference selections, hook choices, edits and approvals survive refresh in localStorage. **Reset saved run** clears only this demo's state. If browser storage is unavailable, the UI explains that changes will not survive refresh.
- Approve/Edit/Skip, Undo/Restore and the confirmation step are functional. The week exports a real PDF and CSV, containing only approved ideas and saved edits. CSV values are quoted and formula-neutralised. Clipboard export uses CSV (ICS is not designed).
- `/dev/components` shows the shared components, loading/error states and agent poses.

## Fixtures and honest placeholders

The 12 JSON files in `fixtures/` reproduce **example Figma copy**, not captured Oriane/agent results. They are marked `status: example`; view counts, handles and credit estimates stay `[N]`/`@[handle]`. The sample meal is the actual Figma asset, explicitly labelled as a sample. Example QC scores are labelled as examples.

`lib/fixtures.ts` validates every envelope and output with Zod. Replace a fixture with the same shape and `status: final`, including local asset paths, then rebuild; no loader changes are needed. URLs and capture-dependent facts must come from a real run. The credit ledger starts at **64**, the only documented actual spend in master-brief section 9. Per-clip costs remain unknown. A forced credit-limit state simulates 700 without changing the saved ledger. Generation is disabled at the cap and rejects a known estimate exceeding the balance; replay never spends real credits.

All fonts, mascot art, Figma image/SVG assets and the single hero film are local. Agent responses never require a network connection. One online visit caches the production replay for disconnected navigation and refresh; it does not need a native install.

## Known limitations and brief decisions

- Name/business remain `PRODUCT_NAME` and `DEMO_BUSINESS` constants; no business identity or factual performance is invented.
- Figma is the visual reference. The old Tailwind-default rules in `docs/04` are explicitly superseded by master-brief section 4.
- No captured Kling v1/v2 clips exist. Review therefore shows the designed example still and says so; the hero is real supplied output, not substituted for a review clip. Third regeneration, a replacement idea and a fresh week need additional fixtures; requests keep the existing work and explain what is missing rather than inventing an agent answer.
- No live rewriting occurs: a change request is retained beside the saved example response. Inline user editing is functional; its editor is a minimal extension of the designed S6 editor because S4 has no edit state.
- Credits are retained after Stop, not reset. No replay deducts additional credits: actual spend is read from the captured ledger, avoiding double-counting a saved generation.
- Export filenames explicitly include `nothing-posted`. Files are generated locally on demand, so the Figma claim about retaining files for `[N] days is not made.
- Source links, transcripts and frames remain unavailable until captured, rather than claiming the sample has a real Instagram URL or transcript.
- Desktop is the designed target. Narrower layouts stack sensibly but are not Figma-designed. Accessibility findings and verification results are recorded in the PR.

## Start here

The main branch's marketing landing page is preserved in `src/app/page.tsx` and mounted by the replay shell at `/`. The root `app/` owns all real routes, including `/start`; the old onboarding placeholder is removed. Presenter settings carry through each CTA.

1. [`docs/16-devin-master-brief.md`](docs/16-devin-master-brief.md) is the **master build brief**: every screen and state with Figma frame IDs and copy, design tokens, fixtures, rules and an acceptance checklist. (`docs/15-devin-build-brief.md` is the earlier short version.)
2. [`fixtures/README.md`](fixtures/README.md) is the saved-response contract. **Most fixtures are not captured yet**, so show labelled placeholders, never invented numbers.
3. [`design/tailwind-theme.css`](design/tailwind-theme.css) holds the Natashh design tokens as a Tailwind v4 theme.

## What is in the repo

| Path              | What                                                                                                                                                                                                                         |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `docs/`           | Plan, Mobbin research, flow, per-screen copy and build notes (S1 to S7), agent skills and connections, hero video brief and QC notes, build brief                                                                            |
| `public/agents/`  | Agent images (Nora, Maher, Sara, Adam, Ronnie, Aladdin) in six states each, 640 px wide webp                                                                                                                                 |
| `design/`         | Tailwind theme with the Natashh tokens                                                                                                                                                                                       |
| `fixtures/`       | Contract for the saved responses                                                                                                                                                                                             |
| `design/screens/` | 57 renders of every Figma frame (home, S1 to S7, all states) with their Figma node ids, as visual references                                                                                                                 |
| `agents/`         | Sanitised snapshot of the six Hermes agent profiles: `SOUL.md`, every skill, and an `agent.json` manifest each. Read `docs/18` first                                                                                         |
| `hero-video/`     | Silent 1:1 hero video: `hero_cut_v3_intro.mp4` (current: intro scene + on-screen text), `hero_cut_v2_supers.mp4` (without the intro), `hero_rough_cut_v1.mp4` (no text), the nine source clips, and the ffmpeg filter graphs |

## Things to know

- **Design source of truth is Figma**, not this repo. Screen frames are listed with node IDs in the build brief.
- **Fonts:** Space Grotesk (titles) and Instrument Sans (body) are bundled locally, with Noto Sans Arabic embedded in PDFs. The hero video's on-screen text uses Arial Bold stand-ins.
- **Hero video** is a rough cut: the views ticker is a scripted count labelled "Illustrative count", there is no loop point, and it is 12 MB.
- **Agents are definitions, not running services.** The app plays saved responses and never calls an agent. Secrets are not in the repo; `.env.example` lists variable names only.
- **Not done:** mobile layouts, accessibility review, Figma prototype links, real Oriane and Kling captures.
- Mobbin reference screenshots are not included. The research doc links to the Mobbin pages.
