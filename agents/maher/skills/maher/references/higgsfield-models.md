# Higgsfield via Composio — the generation router

## Two connections exist — use the native MCP

| Path | Endpoint | Account it lands on | Use |
|---|---|---|---|
| **Native MCP (preferred)** | `https://mcp.higgsfield.ai/mcp` — OAuth (PKCE + DCR), tokens in `profiles/maher/mcp-tokens/higgsfield.*` | **Creator plan, 2,777.66 credits** (verified 12 Dec 2026) | all generation |
| Composio toolkit | `higgsfield_mcp` / `higgsfield_mcp_messet-forbid` (ACTIVE) | a **different, free** account — 0 credits | fallback only; never assume parity |

The two connections are not the same account. A balance read from one says nothing about the other. **Maher's default path is the native MCP tools** (`generate_video`, `models_explore`, `balance`, `job_status`, …); the `composio execute HIGGSFIELD_MCP_*` route is the fallback when the MCP session is unavailable.

## Approval policy — non-negotiable
- **No generation runs without explicit, per-render authorisation from the owner.** State the model, duration, resolution, ratio and estimated credits, then wait.
- **No Seedance renders for testing, ever.** Seedance is reserved for approved hero shots.
- **Tests use Kling 3.0 (`std`, 5 s, sound off)** — one render per approval, never a batch.
- Quote cost with `estimate_video_cost` before asking; never guess a credit figure.
- `tools.include` is set to 19 generation-relevant tools, but the filter is **not** a safety wall: an excluded tool (`show_plans_and_credits`) was called successfully through the bridge on 12 Dec 2026. The only real controls are this policy and the account's own limits.

## Tools that matter to Maher
| Tool | Use |
|---|---|
| `HIGGSFIELD_MCP_MODELS_EXPLORE` | list/search/get/recommend models with params, ratios, durations, free-gen availability |
| `HIGGSFIELD_MCP_GENERATE_VIDEO` | submit a video generation |
| `HIGGSFIELD_MCP_GENERATE_VIDEO_BATCH` | several shots in one call |
| `HIGGSFIELD_MCP_JOB_STATUS` / `JOBS_WAIT` | poll a render |
| `HIGGSFIELD_MCP_BALANCE` | credits + plan (check before every paid run) |
| `HIGGSFIELD_MCP_MEDIA_UPLOAD` / `MEDIA_IMPORT_URL` | get the reference pack into the account |
| `HIGGSFIELD_MCP_VIDEO_ANALYSIS_CREATE` / `_STATUS` | platform-side video analysis (secondary evidence, not a substitute for Maher's QC) |
| `HIGGSFIELD_MCP_VIRALITY_PREDICTOR` | directional pre-test score; treat as a weak signal |
| `HIGGSFIELD_MCP_UPSCALE_VIDEO` | finish a 720p draft instead of re-rendering hero |

## The routing policy
| Job | Default model | Why |
|---|---|---|
| Hook variants, volume reels, tests | `kling3_0` std, 5 s, sound off | cheapest usable unit |
| Draft blocking check | `seedance_2_5` at 480p, or `kling3_0` std | answer "does the move work" for pennies |
| Hero shot, product fidelity, dialogue | `seedance_2_5` 720p/1080p, omni_reference | best reference adherence + native audio |
| Start/end frame continuity | `kling3_0` (start_image + end_image) or Seedance first/last frame | exact bookends |
| UI/product screen work | `veo3_1` | clean graphics |
| Last-resort polish | `topaz_video`, `video_upscale`, `fps_boost` | repair, not rescue |

Never pick a model before calling `MODELS_EXPLORE` — the catalogue changes and the expensive default (`auto`) maps to Seedance 2.5.

## Tool surface available in the profile (19 selected)
`balance` · `models_explore` · `estimate_video_cost` · `estimate_image_cost` · `generate_video` · `generate_video_batch` · `job_status` · `jobs_wait` · `media_upload` · `media_import_url` · `media_confirm` · `upscale_video` · `reframe` · `motion_control` · `video_analysis_create` · `video_analysis_status` · `show_generations` · `show_generation_by_ids` · `transactions`

The server exposes 276 tools in total; the rest (ads studio, website builder, 3D scene builder, contests) are out of Maher's remit.

## Cost discipline with real prices
Always call `estimate_video_cost` (or `models_explore action=get`) before proposing a render. The model card gives duration, mode, sound and resolution — the estimate tool turns that into credits. A Kling 3.0 `std` 5 s silent render is the cheapest useful unit; 4K and audio are the two biggest multipliers.
