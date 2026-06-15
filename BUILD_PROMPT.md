# Build Prompt: React Vite Tailwind GSAP Landing Intro

Build a cinematic fullscreen landing intro using React, Vite, Tailwind CSS, and GSAP. The app should be a single viewport-height landing page with a fullscreen loader, a horizontal row of media cards, a center video card that expands to fullscreen, and final brand content revealed over the video.

Use one main `App.tsx` component for the page. No routing is needed.

**Tech stack:**

- React with Vite
- TypeScript
- Tailwind CSS v4 (`@tailwindcss/vite` plugin)
- GSAP installed from npm
- Remote image and video assets hosted

**Key Tailwind v4 differences from v3:**
- **No `tailwind.config.js`** — configuration is done via CSS `@theme`
- **No `postcss.config.js`** — use the `@tailwindcss/vite` plugin directly
- **CSS entry uses `@import "tailwindcss"`** instead of `@tailwind base/components/utilities`
- **Custom values** are defined inside `@theme {}` blocks in your CSS
- **Gradients** use `bg-linear-to-*` instead of `bg-gradient-to-*`
- All images/video are remote and referenced by URL in `App.tsx`; no local `assets/` needed.

**Coding structure overview:**

The entire landing page lives in two files:

| File | Role |
|---|---|
| `src/index.css` | `@import "tailwindcss"`, `@theme` tokens (colors, fonts), global reset, `@layer utilities` for `.reveal` / `.nav-reveal` classes |
| `src/App.tsx` | Single component containing JSX, refs, a `MEDIA_ASSETS` array, and a `useEffect` that drives the GSAP timeline through the 4-phase sequence |

No routing, no state management, no additional components. A `MEDIA_ASSETS` constant array holds the five remote URLs (four images + one video at index 2). The `useEffect` handles the full animation timeline: preload wait → loading bar loop → loader exit → card entry → video expansion → text reveals. GSAP tweens and `window.addEventListener("load", ...)` manage lifecycle cleanup.

**Core experience:**

The landing sequence has four phases:

1. A dark fullscreen loader with a thin animated loading bar moving left to right at the top.
2. The loader slides upward while five media cards enter from offscreen left into one horizontal row.
3. The center video card expands to fill the full viewport and becomes the background.
4. Brand, description, contact, socials, and navigation text reveal upward over the fullscreen video.

**Dependencies:**

```bash
npm install react react-dom gsap tailwindcss @tailwindcss/vite
```

The `vite.config.ts` must include both the React plugin and the Tailwind v4 Vite plugin:

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

No `postcss.config.js` or `tailwind.config.js` files are needed — Tailwind v4 configures itself via `vite.config.ts` and `src/index.css`.

**Fonts and base styling:**

- Use a modern sans-serif stack based on `Inter`, `ui-sans-serif`, `system-ui`, `-apple-system`, `BlinkMacSystemFont`, and `Segoe UI`.
- The visual style should be minimal, cinematic, editorial, and polished.
- The loader is black `#121212`.
- The base stage is off-white `#f5f5f5`.
- Final text is warm white `#f7f7f2` over the video.
- Use `@import "tailwindcss"` at the top of `src/index.css`:

```css
@import "tailwindcss";

@theme {
  --font-sans: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --color-loader: #121212;
  --color-stage: #f5f5f5;
  --color-final-text: #f7f7f2;
}

* {
  box-sizing: border-box;
}

html,
body,
#root {
  width: 100%;
  min-height: 100%;
  overflow: hidden;
  background: var(--color-stage);
}

body {
  font-family: var(--font-sans);
}

a {
  color: inherit;
  text-decoration: none;
}
```

Colors defined via `@theme` become Tailwind utilities like `bg-loader`, `text-final-text`, etc.

**Tailwind requirements:**

- Use Tailwind utility classes for layout, sizing, color, spacing, responsive behavior, and typography.
- Use `src/index.css` only for `@import "tailwindcss"`, `@theme` tokens, base reset styles, and small custom utilities.
- Create custom CSS utility classes for reveal wrappers using `@layer utilities`:

```css
@layer utilities {
  .reveal {
    display: block;
    overflow: hidden;
  }

  .reveal > * {
    display: block;
    will-change: transform;
  }

  .nav-reveal > * {
    display: inline-block;
  }
}
```

**React component structure — `App.tsx`:**

```tsx
import { useEffect, useRef } from "react";
import gsap from "gsap";

const ROTATIONS = [-12, 8, -5, 10, -9];
const MEDIA_ASSETS = [
  "https://ik.imagekit.io/8xuwzp5hm/Web-Assets/Steel-Works/images/img_1.webp",
  "https://ik.imagekit.io/8xuwzp5hm/Web-Assets/Steel-Works/images/img_2.webp",
  "https://ik.imagekit.io/8xuwzp5hm/Web-Assets/Steel-Works/videos/video.mp4",
  "https://ik.imagekit.io/8xuwzp5hm/Web-Assets/Steel-Works/images/img_3.webp",
  "https://ik.imagekit.io/8xuwzp5hm/Web-Assets/Steel-Works/images/img_4.webp",
];

export default function App() {
  const loaderRef = useRef<HTMLDivElement>(null);
  const loadingBarRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const videoCardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const registerCard = (el: HTMLDivElement | null, i: number) => {
    cardRefs.current[i] = el;
    if (i === 2) {
      (videoCardRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
    }
  };

  useEffect(() => {
    // 1. Wait for full page load before starting
    // 2. Loading bar loop
    // 3. Timeline: loader exit + cards enter
    // 4. Video card expansion
    // 5. Text reveals
    return () => { /* cleanup */ };
  }, []);

  return (
    <main>
      <section>{/* 5 media cards using registerCard refs */}</section>
      <section>{/* final UI content with .reveal wrappers */}</section>
      <div ref={loaderRef}>
        <div ref={loadingBarRef} />
      </div>
    </main>
  );
}
```

**Ref usage:**

- `loaderRef` → dark fullscreen loader `<div>`
- `loadingBarRef` → thin white bar inside loader
- `cardRefs` → array of 5 card elements (use `registerCard` callback ref)
- `videoCardRef` → 3rd card (center, the video card); set by `registerCard` when `i === 2`
- `videoRef` → the `<video>` element inside the center card
- **No React state** is used for the animation timeline; everything is GSAP-driven.
- All animations are created and cleaned up inside `useEffect`.

**Main JSX structure:**

```tsx
<main className="relative h-screen w-screen overflow-hidden bg-[#f5f5f5]" aria-label="BrandName landing page">
  <section className="absolute inset-0 z-[5] grid place-items-center [perspective:1200px]" aria-hidden="true">
    {MEDIA_ASSETS.map((asset, i) => (
      <div
        key={i}
        ref={(el) => registerCard(el, i)}
        className="absolute h-[min(300px,46vw)] w-[min(450px,70vw)] overflow-hidden bg-[#202020] shadow-[0_30px_90px_rgba(0,0,0,0.45)] will-change-[transform,width,height,left,top] max-[760px]:h-[49vw] max-[760px]:w-[74vw]"
      >
        {i === 2 ? (
          <video ref={videoRef} className="block h-full w-full object-cover" src={asset} muted playsInline autoPlay loop preload="auto" />
        ) : (
          <img className="block h-full w-full object-cover" src={asset} alt={`Cinematic shot ${i + 1}`} />
        )}
      </div>
    ))}
  </section>

  <section className="pointer-events-none absolute inset-0 z-50 flex flex-col justify-between p-[clamp(22px,4vw,48px)] text-[#f7f7f2] [text-shadow:0_1px_24px_rgba(0,0,0,0.36)] before:absolute before:inset-0 before:-z-10 before:content-[''] before:bg-linear-to-b before:from-black/55 before:via-black/25 before:to-black/55">
    {/* final content */}
  </section>

  <div ref={loaderRef} className="fixed inset-0 z-40 overflow-hidden bg-[#121212]" aria-hidden="true">
    <div className="absolute left-0 top-0 h-[3px] w-full overflow-hidden">
      <div ref={loadingBarRef} className="h-full w-[42vw] -translate-x-[105%] bg-[#f7f7f2]" />
    </div>
  </div>
</main>
```

**Media cards:**

- Render exactly five media cards from `MEDIA_ASSETS` using `.map()`.
- Indices 0, 1, 3, 4 are `<img>` elements; index 2 is a `<video>` element.
- The center card (index 2) uses `videoCardRef` via the `registerCard` callback.
- All cards share these Tailwind classes:

```tsx
absolute h-[min(300px,46vw)] w-[min(450px,70vw)] overflow-hidden bg-[#202020] shadow-[0_30px_90px_rgba(0,0,0,0.45)] will-change-[transform,width,height,left,top] max-[760px]:h-[49vw] max-[760px]:w-[74vw]
```

- Images and video use: `className="block h-full w-full object-cover"`
- The video includes `muted`, `playsInline`, `autoPlay`, `loop`, and `preload="auto"`.

**Final UI content:**

The final UI appears above the fullscreen video, wrapped in a section with a dark overlay gradient (`bg-linear-to-b from-black/55 via-black/25 to-black/55`).

Top content:

- Brand title: `BrandName` as `<h1>`
- Brand subtitle: `- Visual Direction & Design` as `<p>`
- Navigation links: `Projects`, `Play`, `About` as `<a>` elements
- On desktop, brand is left and nav is right.
- On mobile under `760px`, stack the top bar vertically and distribute nav links across the full width.

Description copy split into three reveal lines:

```text
A creative partner helping brands shape bold ideas through
imagination and craft while pushing boundaries through design
and technology.
```

Bottom content:

- Contact block with an inline arrow SVG and label `Info.`
- Email text: `info@email.com`
- Social links: `Instagram` and `linkedin`
- Social links are pill buttons with a light border and rounded full shape, plus hover transition to light background.

**Reveal wrapper contract:**

Every text element that should animate upward must use this structure:

```tsx
<span className="reveal"><span>Text here</span></span>
```

For the main brand heading, the inner element can be an `<h1>`:

```tsx
<span className="reveal"><h1 className="text-[2rem] font-medium tracking-[-0.08em]">BrandName</h1></span>
```

Do not animate reveal text opacity. Hide and show reveal text using vertical transform only.

**Suggested Tailwind styling for final content:**

- `.site-content`: `pointer-events-none absolute inset-0 z-50 flex flex-col justify-between p-[clamp(22px,4vw,48px)] text-[#f7f7f2]`
- Top bar: `flex items-start justify-between gap-6 max-[760px]:min-h-[38vh] max-[760px]:flex-col`
- Brand container: `flex flex-col gap-4`
- Brand: `flex flex-col items-start`
- Brand title: `text-[2rem] font-medium tracking-[-0.08em]`
- Brand subtitle: `mt-3 text-[clamp(14px,1.45vw,18px)] tracking-[-0.03em]`
- Nav: `pointer-events-auto flex gap-[clamp(16px,3vw,42px)] text-[clamp(14px,1.35vw,18px)] tracking-[-0.03em] max-[760px]:w-full max-[760px]:justify-between`
- Description: `mt-8 max-w-[790px] text-[clamp(25px,3vw,46px)] tracking-[-0.075em]`
- Contact: `flex flex-col items-start min-w-[210px] text-[clamp(14px,1.25vw,16px)] tracking-[-0.03em] max-[760px]:min-w-0`
- Content bottom: `flex flex-col max-[760px]:mt-7`
- Info line: `inline-flex items-center gap-1.5 font-medium leading-none` with `w-4 h-4 fill-[#f7f7f2]` arrow SVG
- Socials: `pointer-events-auto mt-4 flex gap-2`
- Social links: `inline-flex items-center justify-center rounded-full border border-[#f7f7f2]/90 px-3.5 py-1 leading-none text-[clamp(14px,1.25vw,16px)] hover:bg-[#f7f7f2] hover:text-[#121212] transition-colors duration-300`

**GSAP animation requirements:**

Define the rotation array exactly as:

```ts
const ROTATIONS = [-12, 8, -5, 10, -9];
```

Create a repeating loading bar animation:

```ts
const loadingLoop = gsap.to(loadingBar, {
  x: "245vw",
  duration: 1.25,
  ease: "none",
  repeat: -1,
});
```

Initially set all cards offscreen left:

```ts
gsap.set(cards, {
  x: () => -window.innerWidth * 0.95,
  y: 0,
  rotate: -26,
  transformOrigin: "50% 50%",
});
```

Initially hide all reveal inner elements:

```ts
gsap.set(".reveal > *", { yPercent: 110 });
```

Create `getCardPositions()` inside the effect. It computes responsive horizontal card positions from the first card width:

```ts
const getCardPositions = () => {
  const cardW = cards[0].offsetWidth;
  const gap = Math.max(cardW + 40, window.innerWidth * 0.24);

  return cards.map((_, i) => ({
    x: (i - 2) * gap,
    y: 0,
    rotate: ROTATIONS[i],
    zIndex: i === 2 ? 7 : i < 2 ? 2 + i : 9 - i,
  }));
};
```

Create `playVideo()` that calls `video.play()` and catches autoplay errors silently:

```ts
const playVideo = () => {
  const promise = video.play();
  if (promise) promise.catch(() => {});
};
```

**Timeline requirements (`startIntro` function inside `useEffect`):**

- Play the video via `playVideo()`.
- Kill the loading loop.
- Animate the loading bar quickly to `x: "245vw"` with `duration: 0.3`, `ease: "power2.out"`.
- Compute layout with `getCardPositions()`.
- Set card z-index values from the computed layout via `gsap.set(card, { zIndex: ... })`.
- Create a GSAP timeline with `defaults: { ease: "power2.inOut" }` and `onComplete` that sets `loader.style.display = "none"`.
- Animate the loader upward with `yPercent: -100`, `duration: 1.5`, starting at `0.2` seconds.
- Animate all cards into computed row positions at the same time as the loader exit, with `duration: 1.35` and `stagger: 0.08`, starting at `0.2`.
- Add a label named `cardsSettled` after cards arrive.
- Expand the video card after `cardsSettled+=0.3` to full viewport using `width: window.innerWidth`, `height: window.innerHeight`, `x: 0`, `y: 0`, `rotate: 0`, `duration: 1`, `ease: "power3.inOut"`, `zIndex: 12`.
- Reveal text after video expansion in this order:
  - Brand elements from `.brand .reveal > *`
  - Description elements from `.description .reveal > *`
  - Contact elements from `.contact .reveal > *`
  - Navigation elements from `.nav .reveal > *`
- Use `yPercent: 0`, `ease: "power3.out"`, with staggered durations: brand `0.8s`/`stagger 0.1`, description `0.85s`/`stagger 0.12`, contact `0.75s`/`stagger 0.1`, nav `0.72s`/`stagger 0.08`.
- Overlap reveal groups with negative offsets: `"-=0.4"` (brand), `"-=0.5"` (description), `"-=0.5"` (contact), `"-=0.7"` (nav).

**React lifecycle details:**

- Run the intro only after the page and media are loaded.
- Inside `useEffect`, check if `document.readyState === "complete"` — if so, call `startIntro()` immediately.
- Otherwise, add `window.addEventListener("load", startIntro, { once: true })`.
- Clean up on unmount by removing the load listener, killing the loading loop, and killing tweens for cards, loader, reveal elements, and the video card using `gsap.killTweensOf()`.

**Responsive behavior:**

- The layout must be mobile-first and fully responsive.
- Under `760px`, stack the brand and nav vertically with `max-[760px]:min-h-[38vh] max-[760px]:flex-col`.
- Under `760px`, media cards are `74vw` wide and `49vw` tall.
- The nav spans full width and spaces links evenly on mobile using `max-[760px]:w-full max-[760px]:justify-between`.
- The contact block removes its fixed width on mobile with `max-[760px]:min-w-0`.
- The bottom content gets extra top margin on mobile with `max-[760px]:mt-7`.
- Keep all text readable on mobile using `clamp()` values.
- Do not introduce page scrolling; the app remains one fixed viewport.

**Visual and animation direction:**

- The intro should feel cinematic, minimal, editorial, and polished.
- Media cards remain horizontally aligned on the same `y: 0` axis.
- The row is centered around the video card.
- The video expansion happens before final UI reveal.
- Final UI always remains above the fullscreen video.
- Keep the dark overlay gradient for readability.
- Do not add extra sections, routing, or complex state management.

**Files that should NOT be created or modified:**

- `src/App.css` — kept empty, not imported anywhere.
- `public/` — no local assets needed; all media is remote.
- No additional components, hooks, or utility files beyond `src/App.tsx` and `src/index.css`.

**Verification checklist:**

- The Vite app starts with `npm run dev`.
- The page loads without console errors.
- The loader bar loops before the page load event completes.
- The dark loader exits upward.
- Five media cards enter from the left into one horizontal row.
- Cards have varied rotations from the `ROTATIONS` array.
- The center video card expands fullscreen and keeps playing muted and looped.
- Brand, description, contact, socials, and nav reveal upward over the video.
- Text is not clipped after reveal.
- The final content remains visible above the video.
- Desktop and mobile layouts remain readable.
- No horizontal or vertical scrolling is introduced.
