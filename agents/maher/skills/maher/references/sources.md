# Sources — read and verified during the build

Access date for all rows: **12 December 2026**. Sources are grouped by how they were used.

## Primary — platform and product documentation (verified)
| Source | URL | Used for |
|---|---|---|
| BytePlus ModelArk — Create a video generation task | https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api | Seedance input limits, ref counts, modes |
| BytePlus ModelArk — Video generation tutorial | https://ai.byteplus.com/ark/region:ap-southeast-1/docs/video-generation-tutorial | durations, resolutions, ratios, media constraints |
| BytePlus ModelArk — Seedance 2.0 series | https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0 | model IDs, output specs, omni reference |
| BytePlus — Seedance 2.5 prompt guide | https://docs.byteplus.com/en/docs/modelark/seedance-2-5-prompt-guide | timecoded multi-shot prompt structure, camera language |
| BytePlus — Seedance 2.0 prompt guide | https://docs.byteplus.com/en/docs/modelark/seedance-2-0-prompt-guide | reference mapping, one-move rule, action phrasing |
| BytePlus — how to write better Seedance 2.5 prompts | https://ai.byteplus.com/resources/how-to-write-better-seedance-2-5-prompts | one-sentence summary, timeline, constraint placement |
| Oriane — API overview | https://oriane.xyz/api | endpoints, Bearer auth, credit model |
| Oriane — MCP server | https://oriane.xyz/mcp | endpoint, tool list, auth |
| Oriane — How to search | https://oriane.xyz/how-to-search | filters, tabs/AND-OR, 3-month window, 5,000 follower floor, indexing lag |
| Oriane — llms.txt | https://oriane.xyz/llms.txt | coverage claims, endpoint index |
| Oriane — Pricing | https://oriane.xyz/pricing | projections 2/24/48 credits, free tier |
| Oriane — REST reference (OpenAPI) | https://connect.oriane.xyz/rest/docs | query surface |
| YouTube Help — three-minute Shorts | https://support.google.com/youtube/answer/15424877 | Shorts length rules |
| YouTube Help — creating Shorts | https://support.google.com/youtube/answer/10059070 | 3-minute ceiling, views counting |
| Instagram Help — record a reel | https://help.instagram.com/2720958398006062 | 20-min record, 3-min recommendation line |
| Meta Ads Guide — Reels | https://www.facebook.com/business/ads-guide/update/video/instagram-reels | ad duration, 1440×2560, safe zone percentages |
| TikTok Ads Help — auction in-feed | https://ads.tiktok.com/resources/help/article/tiktok-auction-in-feed-ads | ratios, min resolution, 10-min max, file spec, safe-zone templates |
| TikTok Ads Help — reservation in-feed | https://ads.tiktok.com/help/article/tiktok-reservation-in-feed-ads-reach-frequency | 5–60 s, 9–15 s recommendation, bitrate |

## Secondary — cross-checks (used, not trusted blindly)
| Source | URL | Note |
|---|---|---|
| Higgsfield model card via Composio (`kling3_0`, `seedance_2_5`) | composio execute HIGGSFIELD_MCP_MODELS_EXPLORE | live parameter surface for both models, read 12 Dec 2026 |
| Oriane API field/aggregation notes (public repo) | https://github.com/4waiz/kandelta/blob/main/docs/ORIANE_API_NOTES.md | projection field lists, aggregation behaviour — consistent with the official docs |
| Oriane benchmark claim | https://oriane.xyz/llms.txt | #1 of 7 in Firecrawl Alexandria, Dec 2026 — vendor-published, unverified |

## Craft references (reading list, not quoted)
- American Society of Cinematographers — American Cinematographer archive (lighting, lensing practice)
- StudioBinder — shot size, camera movement and blocking guides
- No Film School — directing, coverage and edit grammar
- Frame.io Insider — post-production and review workflows
- Walter Murch, *In the Blink of an Eye* — cut logic and the rule of six
- David Bordwell & Kristin Thompson, *Film Art* — continuity, 180°, eyelines
- Bruce Block, *The Visual Story* — contrast, space, rhythm

## Where sources disagree (recorded, not resolved silently)
1. **Oriane's data window.** The brief says ~2 years of content; Oriane's search documentation says the Date filter covers the last 3 months only. The build plans around 3-month windows and says so in every report.
2. **Oriane transcript/frame thresholds.** 5,000-view / 20,000-view thresholds are widely repeated but absent from the public docs. Treated as unverified until a live query proves them.
3. **TikTok length.** Auction allows 10 minutes; reservation allows 5–60 s with 9–15 s recommended. Both are true for different buys.
4. **Instagram safe zone.** Meta publishes percentages for ads only; organic Reels have no published figure. The ad number is used as a conservative default and labelled as such.
5. **Seedance caps.** There is no single "per generation" cap: 2.5 allows 30 s, 2.0 allows 15 s, 1.0 allows 12 s. Any handoff must state the model.
