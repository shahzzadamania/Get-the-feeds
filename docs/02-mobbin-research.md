# Mobbin research: patterns behind each screen

Done 2026-12-12 through the Mobbin connector (web platform), 9 searches. Every reference below was opened and looked at, and every link goes to the screen on Mobbin. This is the evidence for the "design decisions" slide.
Searches run: social media marketing tool onboarding (flows); social media content calendar; AI agent working on a task with progress steps; video library grid with performance metrics; content approval queue; video review with timestamped comments; AI generated video result with regenerate option.

## Screen map

| # | Our screen | Pattern we took | References |
|---|---|---|---|
| S1 | Onboarding (sector, city, channels) | Short stepped setup, progress indicator, a Skip, one question per screen; channel choice as selectable tiles | [Buffer onboarding flow](https://mobbin.com/flows/f018a348-ce88-40ed-8e74-fa372ac7c380), [Hootsuite onboarding flow](https://mobbin.com/flows/ec68a2ae-241f-4079-babe-629f34d48a9b), [Assembly onboarding flow](https://mobbin.com/flows/7c4e57fa-2085-4875-b600-f569dc9a2c8d) |
| S2 | Agents working | A step counter with progress bar and time left, tool-call chips under each step; or a run timeline with Prompt / Reason / Tool tags | [Rox](https://mobbin.com/screens/107c729c-a68d-48e3-8ece-51d43eff4215), [Browserbase](https://mobbin.com/screens/38e3e1bc-2a5c-4f7b-aa64-00ab6f736224), [Relevance AI](https://mobbin.com/screens/c1486516-90be-4b17-9bb7-f7d5e3290911), [ChatGPT](https://mobbin.com/screens/b045e2cd-4f54-424a-97f6-4c5954f0c1e1), [Lindy](https://mobbin.com/screens/9f4affd5-f387-4149-860e-95c83f9bbba5), [Manus](https://mobbin.com/screens/59dd33d5-6390-464e-a5b0-48ceced1b893) |
| S3 | Pattern board of winning videos | Rows of video thumbnails with titles; vertical short-video cards with a metric chart; a side panel with view and completion stats | [Runway](https://mobbin.com/screens/267a2971-d34a-43ea-96bd-e15cfd6e1e3f), [Whop](https://mobbin.com/screens/cd922244-c4a7-4145-a4ac-e813fc30818e), [Loom](https://mobbin.com/screens/d7469057-b819-486c-9433-866924e0df75), [Hotjar](https://mobbin.com/screens/c835a29a-b9ca-4a87-913b-d887b8258621) |
| S4 | Agent output (scripts, shot lists) | Chat on the left, the generated document in a canvas on the right | [Jasper](https://mobbin.com/screens/62c4884e-64ca-45f9-a2b8-628daa405097) |
| S5 | Approval queue | Review modal with Preview & Edit, Generate New, Dismiss, Approve and a scheduled time; accept/decline rows that show the AI's reasoning; a table with status chips | [Wix AI Marketing Agent](https://mobbin.com/screens/2304336e-a523-460e-9f8a-2d5ed586144b), [AirOps](https://mobbin.com/screens/6642909e-6268-45ee-8028-72f19c646023), [Canva approvals](https://mobbin.com/screens/5bc6bcff-a204-4f8f-a674-f065e5ce2c1c) |
| S6 | 7-day weekly plan | Calendar preview beside editable content-type rules, with an "Add to calendar" confirm; month/week calendar with post chips | [Klaviyo campaign planner](https://mobbin.com/screens/be15ea56-2ca9-4278-bc44-37d192dfc3c2), [Canva Content Planner](https://mobbin.com/screens/5baf57f3-acf9-4d4b-abf6-a86c85fad25a), [Buffer (onboarding flow, whose last screen is its calendar)](https://mobbin.com/flows/f018a348-ce88-40ed-8e74-fa372ac7c380) |
| S7 | Maher's QC review of a generated clip | Video on the left, timestamped comments on the right with a timeline marker | [Frame.io](https://mobbin.com/screens/c2ad415a-4ac9-4b33-a51e-d122e7ee7b81), [Vimeo](https://mobbin.com/screens/0b804d5e-14cc-4929-bf2b-efa3d0388435), [Riverside](https://mobbin.com/screens/f8892b39-699a-4b5d-87ae-95b45e9fdcd5) |
| S8 | Generation and regenerate | Prompt panel on the left, result on the right, a Regenerate button that shows its credit cost; generating-percent state; a model picker (Kling is an option in one) | [Arcade video result](https://mobbin.com/screens/b67b97c6-460f-4b8c-97c5-56d61e106c22), [Grok](https://mobbin.com/screens/e71178ee-b02f-40b4-8f4d-533a1991efcc), [Magnific](https://mobbin.com/screens/270a7b7f-6a73-4159-879c-618094945c48), [Adobe Express](https://mobbin.com/screens/533a7570-2463-4c21-b56b-38fad6b2d7d5) |


## What we are borrowing, and why (the "design decisions" slide)

1. **Onboarding stays short.** Buffer asks one question per screen with dots for progress and a Skip; Hootsuite shows "Step 2 of 3". Our S1 is one screen with three fields.
2. **Show the agents' work as steps, not a spinner.** Rox gives "Step 1 of 7" with time left and the searches it ran as chips; Browserbase logs each Prompt, Reason and Tool. This is how our four agents prove they are working, and the status text can reuse real Oriane query names.
3. **Evidence-first board.** Runway groups videos in labelled rows and Whop pairs vertical clips with a chart. Our formats become rows; each card carries views and interaction numbers from Oriane.
4. **Approval is the product.** Wix's AI agent asks for Approve, Dismiss, Preview & Edit and Generate New before anything is scheduled; AirOps shows its reasoning beside each accept/decline. We combine them: every plan item shows the AI's reason and its source videos.
5. **Review video like a video tool.** Frame.io and Vimeo put comments beside the player with timestamps; this is how Maher's timestamped QC notes (e.g. a hand morphing at 00:03.4) should appear.
6. **Regenerate shows its cost.** Arcade labels Regenerate with a credit amount. With our 700-credit Higgsfield cap, show credits used / remaining on every generation.

## Gaps and cautions (honest)
- Mobbin has no TikTok/Instagram-trend board to copy, so S3 is assembled from adjacent patterns, not one reference.
- Several results are generic (Slite, Google Classroom turned up for "approval queue"), so I only kept the ones that match what we are building.
- References are web only; the demo is a web prototype.
- Mobbin screens are other companies' designs. We use them for patterns (layout, states, flow), not to copy visuals.

## Next, if wanted
- Save these into a Mobbin collection "Natashh Reel Room" so the judges can see it (needs your OK, it changes your Mobbin account).
- Redesign pass on each screen with the Mobbin redesign skill once the first prototype screens exist.

## In Figma
Reference board (26 screens, 8 rows, captions link to Mobbin): https://www.figma.com/design/7oVD5QPlj46AxFd2AF37SG/file?node-id=13644-7585
File 7oVD5QPlj46AxFd2AF37SG, page "Hrishi workspace", frame 13644:7585 "Hackathon · Mobbin reference board", placed to the right of the existing content (x≈76061). Local copies of the images: `mobbin-references/` (kept so the board can be rebuilt; Mobbin image links expire after 30 days).
