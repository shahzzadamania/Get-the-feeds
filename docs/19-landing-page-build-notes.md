# Landing page: build notes (the app's home route)

**Replay integration:** the landing composition and components below are preserved. The root `app/` now owns routing and local fonts; it mounts `src/app/page.tsx` through the replay shell. `/start` is real S1 onboarding, not the historical placeholder described below. Preview CTAs preserve presenter mode and pace. The v3 hero stays in place with an explicit pause/play control. Root CSS contains the Light-mode tokens and uses cascade layers so landing utilities retain their intended design. The full build also caches the replay for offline use. The original standalone-build notes below are historical.

**The marketing landing page is built, and it is the app's home route (`/`).** Devin starts from it: do not rebuild it, extend the app around it. Source design: Figma frame `13651:7734` "Home — Desktop 1440" in file `7oVD5QPlj46AxFd2AF37SG`; render in [../design/screens/home-desktop-1440.webp](../design/screens/home-desktop-1440.webp). Copy and revision history: [06-marketing-home-copy-and-build.md](06-marketing-home-copy-and-build.md).

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (passes)
npm run typecheck  # passes
```

Stack as installed: Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4 (`@tailwindcss/postcss`). No env vars, no backend, no API calls. Fonts (Space Grotesk, Instrument Sans) load through `next/font/google`, so the **first build and dev run need network access to Google Fonts**; Vercel has it.

## What is where

| Figma                                                                                | File                                                                                                    |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| Page shell, 1440 column                                                              | `src/app/page.tsx`                                                                                      |
| Fonts, metadata                                                                      | `src/app/layout.tsx`                                                                                    |
| Natashh tokens + Light mode for the cream panels                                     | `src/app/globals.css` (imports `design/tailwind-theme.css`; `.theme-light` holds the Light-mode values) |
| Nav `13651:7735`                                                                     | `src/components/landing/Nav.tsx`                                                                        |
| Hero `13651:7749`                                                                    | `src/components/landing/Hero.tsx`, `HeroVideo.tsx`                                                      |
| Proof `13651:15533` + note                                                           | `src/components/landing/Proof.tsx`                                                                      |
| Panel · How it works `13654:7789`                                                    | `src/components/landing/HowItWorks.tsx`                                                                 |
| Team `13652:7748`                                                                    | `src/components/landing/Team.tsx`                                                                       |
| Panel · You approve `13654:7791`                                                     | `src/components/landing/YouApprove.tsx`                                                                 |
| Final CTA `13654:7794`                                                               | `src/components/landing/FinalCta.tsx`                                                                   |
| Footer `13652:7822`                                                                  | `src/components/landing/Footer.tsx`                                                                     |
| Page glows (9 layers)                                                                | `src/components/landing/Glows.tsx`                                                                      |
| Logo `13500:2584`, Button `13500:2501`, Chip `13500:2515`, Agent Avatar `13501:2462` | `src/components/ui/*.tsx`                                                                               |
| Screen S1 (placeholder only)                                                         | `src/app/start/page.tsx`                                                                                |

All images and SVGs the design uses were downloaded into `public/landing/` (none reference Figma URLs). The hero video is `public/video/hero.mp4` (the v3 cut with the intro scene, 29.71 s).

## Behaviour

- Every "Try the preview" and "See a sample week" link goes to **`/start`**, which is a **placeholder** for S1. Devin replaces it (brief section 7.1).
- Nav anchors scroll to `#how-it-works`, `#team`, `#you-approve` (smooth, 24 px from the top; honours reduced motion).
- Hero video: autoplay, muted, loop, `playsInline`, `preload="metadata"`; the Figma sample photo is the poster and shows until the video is really playing; it pauses when scrolled off screen; with `prefers-reduced-motion` it never plays and the photo stays.
- The approval card preview on the "You stay in charge" panel is a **static illustration** (not interactive), labelled for screen readers as an example.

## Deviations from the Figma frame (deliberate, please keep or tell the owner)

1. **Hero caption card sits below the video, not on top of it.** In Figma it overlays the bottom of the photo. Over the video it hid the Find / Understand / Create / Ship tracker, so it moved beneath. The hero is about 100 px taller than the frame as a result. **Figma still shows the old overlay.**
2. **The hero card plays the hero video**, not the sample photo (the photo is the poster).
3. **Basic stacking below 1024 px** (and the portraits in the final banner and the glows are hidden below `lg`). Mobile was never designed; this is a fallback, not a design.
4. **Hover colours** for primary and accent buttons use the existing `action-*-hover` tokens. The design shows no hover states.
5. Light mode is a CSS class (`.theme-light`) with the values Figma resolved for those nodes. Gradient stops use the cream primitives.

## Verified, and not

**Verified (2026-12-12, dev server in a browser at 1440 wide):**

- `npm run build` and `tsc --noEmit` pass; `/` and `/start` prerender.
- Side by side with the Figma render, every section, the cream panels, the gradients, the agent banner and the footer are present in the right order and look the same at a glance. Page height matches Figma plus the hero change above (3507 vs 3405 px).
- Brand fonts load (Space Grotesk, Instrument Sans); no console errors; no broken images; every image has an `alt` attribute (decorative ones are empty); one `h1`; the video plays at 564 x 560.
- Nav anchors, CTA route to `/start`, and no horizontal overflow at 375 px.
- Contrast, calculated from the token values (WCAG 2.2 ratios, flat colours): **all text pairs pass AA** (lowest is the accent button, dark text on purple, 5.0:1). **One fail:** the ghost "Skip" and secondary "Edit" button borders (`line-strong` stone-400) on white are **2.32:1** against the 3:1 minimum for UI component boundaries. This is a Natashh token issue and is not changed here; it only affects the non-interactive preview card on the landing page, but the same pair will matter on real buttons in the app.

**Not verified:**

- Side-by-side pixel diff (only a visual comparison).
- Reduced-motion behaviour (the code path exists; it was not exercised in a browser).
- Text over the glows, the photo and the video (contrast was only calculated for flat colours).
- Keyboard order, focus visibility and a screen reader pass; no `axe` scan yet.
- Safari and Firefox; Lighthouse; the Vercel build (not deployed).
- Performance: the portrait and photo PNGs are 0.4 to 1.9 MB each and the video is 12 MB. `next/image` serves resized versions of the PNGs, but the video is served as is.

## Known issues and open items

- Every `[N]` and the "15-second breakfast reveal" are placeholders; the "Numbers in [brackets] are placeholders until measured." line is part of the design and stays until real data exists.
- The hero photo is a Natashh sample image, not a Dubai café the owner chose.
- The scripted views ticker inside the video is captioned "Illustrative count" and is not data.
- The video's on-screen text uses Arial Bold stand-ins; the video has no loop blend and no captions file.
- Product name and logo are undecided (brief section 15); the page uses Natashh as designed.
- `/start` is only a placeholder.
