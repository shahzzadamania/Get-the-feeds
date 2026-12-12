# Get-the-feeds
Hackathon project: Natashh's AI agent team turns Instagram and TikTok trend data (Oriane) into a week of approved short-video content for a restaurant or café.

**Status: design, docs, agent definitions and screen exports only. No app code yet.** The app is meant to be built from the Figma screens and the brief below, running entirely from saved responses.

## Start here
1. [`docs/16-devin-master-brief.md`](docs/16-devin-master-brief.md) is the **master build brief**: every screen and state with Figma frame IDs and copy, design tokens, fixtures, rules and an acceptance checklist. (`docs/15-devin-build-brief.md` is the earlier short version.)
2. [`fixtures/README.md`](fixtures/README.md) is the saved-response contract. **Most fixtures are not captured yet**, so show labelled placeholders, never invented numbers.
3. [`design/tailwind-theme.css`](design/tailwind-theme.css) holds the Natashh design tokens as a Tailwind v4 theme.

## What is in the repo
| Path | What |
|---|---|
| `docs/` | Plan, Mobbin research, flow, per-screen copy and build notes (S1 to S7), agent skills and connections, hero video brief and QC notes, build brief |
| `public/agents/` | Agent images (Nora, Maher, Sara, Adam, Ronnie, Aladdin) in six states each, 640 px wide webp |
| `design/` | Tailwind theme with the Natashh tokens |
| `fixtures/` | Contract for the saved responses |
| `design/screens/` | 57 renders of every Figma frame (home, S1 to S7, all states) with their Figma node ids, as visual references |
| `agents/` | Sanitised snapshot of the six Hermes agent profiles: `SOUL.md`, every skill, and an `agent.json` manifest each. Read `docs/18` first |
| `hero-video/` | Silent 1:1 hero video: `hero_cut_v3_intro.mp4` (current: intro scene + on-screen text), `hero_cut_v2_supers.mp4` (without the intro), `hero_rough_cut_v1.mp4` (no text), the nine source clips, and the ffmpeg filter graphs |

## Things to know
- **Design source of truth is Figma**, not this repo. Screen frames are listed with node IDs in the build brief.
- **Fonts:** Space Grotesk (titles) and Instrument Sans (body), not bundled. The hero video's on-screen text uses Arial Bold stand-ins.
- **Hero video** is a rough cut: the views ticker is a scripted count labelled "Illustrative count", there is no loop point, and it is 12 MB.
- **Agents are definitions, not running services.** The app plays saved responses and never calls an agent. Secrets are not in the repo; `.env.example` lists variable names only.
- **Not done:** mobile layouts, accessibility review, Figma prototype links, real Oriane and Kling captures.
- Mobbin reference screenshots are not included. The research doc links to the Mobbin pages.
