---
name: gsap-landing-intro
description: Use when editing this project's GSAP landing intro, fullscreen loader, horizontal media cards, video expansion, or reveal-text UI in index.html, styles.css, and script.js.
---

# GSAP Landing Intro Skill

Use this skill for changes to the static GSAP landing page in this project. The app is a plain HTML/CSS/JS landing intro using GSAP from CDN, local image assets, and one local video asset.

## Project Files

- `index.html`: DOM structure, media elements, UI text, GSAP CDN, script/style links.
- `styles.css`: full visual layout, responsive rules, loader styling, media-card sizing, final UI styling.
- `script.js`: GSAP timeline, loading loop, media-card positioning, video autoplay, text reveal sequence.
- `assets/images/img_1.webp` through `img_4.webp`: four intro image cards.
- `assets/videos/video.mp4`: muted autoplay video card that expands fullscreen.

## Current Experience

The landing sequence has four main phases:

1. Loader phase.
   - The page starts on a `#121212` fullscreen loader.
   - `.loading-bar` loops left-to-right at the top using a repeating GSAP tween.
   - The base scene behind the loader is `#f5f5f5`.

2. Reveal scene phase.
   - On `window.load`, the loader bar loop is killed.
   - `.loader` animates upward with an ease-in-out feel.
   - Five `.media-card` elements enter from the left into one horizontal row.
   - Cards stay on the same `y: 0` axis and are separated by a computed responsive gap.
   - Cards are angled via the `ROTATIONS` array in `script.js`.

3. Video expansion phase.
   - The center `.video-card` expands to fullscreen.
   - The video remains muted, looped, autoplaying, and `playsinline`.
   - The card rotation resets to `0` as it grows.
   - The video is intentionally behind `.site-content`; `.site-content` uses a high `z-index` and dark overlay for readability.

4. Final UI reveal phase.
   - UI text reveals from below using `.reveal` wrappers with `overflow: hidden`.
   - Do not animate opacity unless explicitly requested.
   - Current reveal order is brand, description, contact info, then navigation.

## Layout Contract

- Keep `.app` as a fixed `100vw` by `100vh` stage with `overflow: hidden`.
- Keep `.media-stage` under `.site-content` in z-index order.
- Keep `.site-content` above the fullscreen video so final UI remains visible.
- Keep `.site-content::before` as the dark readability overlay over the video.
- Keep media cards horizontally aligned unless the user asks for stacked or staggered motion.
- Keep text reveal wrappers as `.reveal > *` so GSAP can target the inner element.

## Animation Contract

Important animation state lives in `script.js`:

- `ROTATIONS`: per-card angle values.
- `getCardPositions()`: computes responsive horizontal x positions and z-index values.
- `loadingLoop`: repeating top loading bar animation.
- Initial `gsap.set(cards, ...)`: sends all cards offscreen left before the intro.
- Initial `gsap.set(".reveal > *", { yPercent: 110 })`: hides reveal text below its wrapper.
- `startIntro()`: main timeline started once on `window.load`.

When editing the timeline:

- Prefer labels or direct chained tweens over nested `.add(functionReturningTween)` patterns.
- Keep video expansion before final UI reveal unless the user requests otherwise.
- If text is clipped after reveal, verify computed transforms are `matrix(..., 0, 0)` or equivalent and check `.reveal` wrapper dimensions.
- If final UI disappears behind the video, check `.site-content` z-index and `.video-card` z-index.
- If the intro row is too wide or too tight, adjust `getCardPositions()` before changing CSS.

## Responsive Rules

- `styles.css` controls card size with `.media-card` and mobile overrides.
- `script.js` controls card spacing with `getCardPositions()`.
- Mobile layout should stack brand/nav, keep nav links readable, and keep contact at the bottom.
- Avoid fixed pixel widths for text blocks except max-width constraints.
- Keep touch targets readable by preserving social button padding and rounded shape.

## Common Edits

To change media card spacing:

- Edit `getCardPositions()` in `script.js`.
- Reduce the mobile gap if side cards are too far offscreen.
- Increase desktop gap if cards overlap too much.

To change video expansion speed:

- Edit the `duration` inside the `intro.to(videoCard, ...)` tween.
- Shorter values feel snappier; longer values feel more cinematic.

To change text reveal order:

- Reorder the chained `.to(...)` calls for `brands`, `descs`, `contacts`, and `navs` in `startIntro()`.

To change final UI copy:

- Edit copy in `index.html` only.
- Preserve `.reveal` wrappers around any text that should animate upward.

To add another media card:

- Add another `.media-card` element in `index.html`.
- Update `ROTATIONS` and z-index logic in `script.js`.
- Revisit `getCardPositions()` because the current math assumes five cards centered around index `2`.

## Verification

Use a local static server from the project root:

```powershell
python -m http.server 4173 --bind 0.0.0.0
```

Then open:

```text
http://localhost:4173/index.html
```

Check:

- No console errors.
- Loader bar moves before load completes.
- Black loader exits upward.
- Five cards enter in one horizontal row.
- Video expands fullscreen and keeps playing muted.
- Final UI appears above video.
- Text is not clipped after reveal.
- Desktop and mobile viewports remain readable.
