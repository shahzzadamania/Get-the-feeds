# Platform specs — verified 12 Dec 2026

Every row cites its source. Re-verify before a large production run; platform pages change without notice.

## TikTok
| Item | Value | Source |
|---|---|---|
| In-feed ad ratio | 9:16 recommended (16:9, 1:1 accepted) | TikTok Ads Help, Auction In-Feed Ads (updated Jun 2026) |
| Min resolution | 540×960 (9:16), 960×540 (16:9), 640×640 (1:1) | same |
| Max length (auction, non-Spark) | 10 minutes | same |
| Reservation in-feed | 5–60 s allowed, **9–15 s recommended** | TikTok Ads Help, Reservation In-Feed (updated Jul 2025) |
| File | mp4/mov/mpeg/3gp/avi, ≤500 MB, ≥516 kbps (auction) / ≥2500 kbps (reservation) | both pages above |
| Safe zone | published as **template files**, not pixel values; depends on ratio, caption length, anchor, and RTL | TikTok Ads Help |
| Working overlay (1080×1920) | 240 px top, 660 px bottom, 120 px sides, 180 px button column (measured from the standard template — not an official number) | measured 12 Dec 2026 |

**Conflict to hold in mind:** auction allows 10 minutes; reservation wants 9–15 s. Quote the one that matches the buy.

## Instagram
| Item | Value | Source |
|---|---|---|
| Reels in app | record/edit up to 20 min; **over 3 min not recommended to non-followers** | Instagram Help, "Record a reel" |
| Reels via API | 3 s – 15 min, ≤300 MB, 9:16 advised | Meta developer docs |
| Reels ad | 0 s – 15 min, 9:16 1440×2560 recommended, ≤4 GB, H.264 + AAC | Meta Ads Guide, Reels |
| Ad safe zone | 14% top, 35% bottom, 6% each side; 40% bottom if a disclaimer | Meta Ads Guide |
| Organic safe zone | **not published** — use the ad numbers as a conservative default | verified absence, 12 Dec 2026 |
| Boost eligibility | Reel must be ≤90 s to be boosted | Instagram Help, "Boost a reel" |
| Feed ratio | 4:5 or 1:1 | Meta |

## YouTube Shorts
| Item | Value | Source |
|---|---|---|
| Max length | 3 minutes (square or vertical), uploads from 15 Oct 2024 | support.google.com/youtube/answer/15424877 |
| Ratio | square or vertical | same |
| Views counted | starts and replays, no minimum watch time (since 31 Mar 2025) | support.google.com/youtube/answer/10059070 |
| Music note | Shorts over 1 min with a Content ID claim are blocked | support.google.com/youtube/answer/10343433 |

## Delivery defaults Maher ships
- Master: 1080×1920, 30 fps, H.264 high, 12–16 Mbps, AAC 192 kbps.
- Provide 4:5 and 1:1 crops only when the media plan needs feed placements.
- Captions: burned-in for social, plus an SRT for platform upload.
- Loudness: -14 LUFS integrated for social playback; peak ≤ -1 dBTP.
