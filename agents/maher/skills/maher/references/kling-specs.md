# Kling 3.0 — via Higgsfield MCP (verified 12 Dec 2026)

Source: Higgsfield model card (`HIGGSFIELD_MCP_MODELS_EXPLORE`, model_id `kling3_0`, read 12 Dec 2026).

## Surface
| Parameter | Value |
|---|---|
| Duration | 3–15 s, whole seconds, default 5 |
| Mode | `std`, `pro`, `4k` |
| Sound | `on` (default) / `off` — off is cheaper |
| Aspect ratios | 16:9, 9:16, 1:1 |
| Media roles | `start_image`, `end_image` |
| Description | multi-shot, audio sync, motion transfer |

Related models on the same connector: `kling3_0_turbo` (cheaper/faster), `kling3_0_motion_control`, `kling_o3_image_reference` (Kling 3.0 Omni), `kling_o3_flf`, `kling_video_edit`, `kling4_0`, `kling_4_0_flash`, `kling2_6`.

## When Maher picks Kling over Seedance
- Volume work: 12 hooks, 6 variants, daily reels — Kling std at 5 s is the cost-effective unit.
- Multi-shot sequences inside one generation (Kling advertises multi-shot).
- When start/end frame control matters more than reference fidelity.
- When the client has no BytePlus access but has Higgsfield credits.

## When Seedance wins
- Product/identity fidelity across a sequence (up to 30 image references).
- Longer single takes (up to 30 s).
- Native audio with dialogue and precise timing instructions.
- Video edit / video extension workflows.

## Prompting difference
Kling responds to a more descriptive, paragraph-style prompt with explicit camera language; it is less reliable on timecoded multi-shot instructions than Seedance 2.5. Give Kling **one scene, one move, one action arc** per generation and chain clips in the edit.
