# Build Prompt: React Vite Tailwind GSAP Landing Intro

Build a cinematic fullscreen landing intro using React, Vite, Tailwind CSS, and GSAP. The app should be a single viewport-height landing page with a fullscreen loader, a horizontal row of media cards, a center video card that expands to fullscreen, and final brand content revealed over the video.

Use one main `App.tsx` component for the page. No routing is needed.

**Tech stack:**

- React with Vite
- TypeScript
- Tailwind CSS
- GSAP installed from npm
- Local image and video assets

**Expected project structure:**

```text
index.html
src/main.tsx
src/App.tsx
src/index.css
tailwind.config.js
postcss.config.js
assets/images/img_1.webp
assets/images/img_2.webp
assets/images/img_3.webp
assets/images/img_4.webp
assets/videos/video.mp4
```

If using Vite imports, place the assets under `src/assets` instead and import them in `App.tsx`. If keeping the assets in `/public/assets`, reference them with `/assets/images/img_1.webp` and `/assets/videos/video.mp4`.

**Core experience:**

The landing sequence has four phases:

1. A dark fullscreen loader with a thin animated loading bar moving left to right at the top.
2. The loader slides upward while five media cards enter from offscreen left into one horizontal row.
3. The center video card expands to fill the full viewport and becomes the background.
4. Brand, description, contact, socials, and navigation text reveal upward over the fullscreen video.

**Dependencies:**

Install GSAP:

```bash
npm install gsap
```

Tailwind should be configured for Vite with `src/**/*.{js,ts,jsx,tsx}` in the `content` array.

**Fonts and base styling:**

- Use a modern sans-serif stack based on `Inter`, `ui-sans-serif`, `system-ui`, `-apple-system`, `BlinkMacSystemFont`, and `Segoe UI`.
- The visual style should be minimal, cinematic, editorial, and polished.
- The loader is black `#121212`.
- The base stage is off-white `#f5f5f5`.
- Final text is warm white `#f7f7f2` over the video.
- Add global reset styles in `src/index.css`:

```css
* {
  padding: 0;
  margin: 0;
  box-sizing: border-box;
}

html,
body,
#root {
  width: 100%;
  min-height: 100%;
  overflow: hidden;
  background: #f5f5f5;
}

body {
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

a {
  color: inherit;
  text-decoration: none;
}
```

**Tailwind requirements:**

- Use Tailwind utility classes for layout, sizing, color, spacing, responsive behavior, and typography.
- Use `src/index.css` only for Tailwind directives, base reset styles, and small custom utilities that Tailwind cannot express cleanly.
- Create custom CSS utility classes for reveal wrappers:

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

**React component structure:**

In `App.tsx`:

- Import `useEffect` and `useRef` from React.
- Import `gsap` from `gsap`.
- Use refs for:
- The loader element
- The loading bar element
- The media card elements array
- The center video card
- The video element
- Create a helper function to register card refs into an array.
- Do not use React state for the animation timeline.
- Create and clean up GSAP animations inside `useEffect`.

**Main JSX structure:**

Use this hierarchy:

```tsx
<main className="relative h-screen w-screen overflow-hidden bg-[#f5f5f5]" aria-label="BrandName landing page">
  <section className="absolute inset-0 z-[5] grid place-items-center [perspective:1200px]" aria-hidden="true">
    {/* five media cards */}
  </section>

  <section className="pointer-events-none absolute inset-0 z-50 flex flex-col justify-between p-[clamp(22px,4vw,48px)] text-[#f7f7f2] [text-shadow:0_1px_24px_rgba(0,0,0,0.36)] before:absolute before:inset-0 before:-z-10 before:content-[''] before:bg-[linear-gradient(180deg,rgba(0,0,0,0.55)_0%,rgba(0,0,0,0.25)_30%,rgba(0,0,0,0.25)_70%,rgba(0,0,0,0.55)_100%)]">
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

- Render exactly five media cards.
- The first, second, fourth, and fifth cards are image cards.
- The third card is the center video card and must have the `videoCardRef`.
- All cards should share these Tailwind classes:

```tsx
absolute h-[min(300px,46vw)] w-[min(450px,70vw)] overflow-hidden bg-[#202020] shadow-[0_30px_90px_rgba(0,0,0,0.45)] will-change-[transform,width,height,left,top] max-[760px]:h-[49vw] max-[760px]:w-[74vw]
```

- Images and video should use:

```tsx
className="block h-full w-full object-cover"
```

- Use these image paths:

```text
assets/images/img_1.webp
assets/images/img_2.webp
assets/images/img_3.webp
assets/images/img_4.webp
```

- Use this video path:

```text
assets/videos/video.mp4
```

- The video must include `muted`, `playsInline`, `autoPlay`, `loop`, and `preload="auto"`.

**Final UI content:**

The final UI appears above the fullscreen video.

Top content:

- Brand title: `BrandName`
- Brand subtitle: `- Visual Direction & Design`
- Navigation links: `Projects`, `Play`, `About`
- On desktop, brand is left and nav is right.
- On mobile under `760px`, stack the top bar vertically and distribute nav links across the full width.

Description copy split into reveal lines:

```text
A creative partner helping brands shape bold ideas through
imagination and craft while pushing boundaries through design
and technology.
```

Bottom content:

- Contact block with an inline arrow SVG and label `Info.`.
- Email text: `info@email.com`
- Social links: `Instagram` and `linkedin`
- Social links should be pill buttons with a light border and rounded full shape.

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
- Brand title: `text-[2rem] font-medium tracking-[-0.08em]`
- Brand subtitle: `mt-3 text-[clamp(14px,1.45vw,18px)] tracking-[-0.03em]`
- Nav: `pointer-events-auto flex gap-[clamp(16px,3vw,42px)] text-[clamp(14px,1.35vw,18px)] tracking-[-0.03em] max-[760px]:w-full max-[760px]:justify-between`
- Description: `mt-8 max-w-[790px] text-[clamp(25px,3vw,46px)] tracking-[-0.075em]`
- Contact: `min-w-[210px] text-[clamp(14px,1.25vw,16px)] tracking-[-0.03em] max-[760px]:min-w-0`
- Content bottom: `flex flex-col max-[760px]:mt-7`
- Info line: `inline-flex items-center gap-1.5`
- Socials: `pointer-events-auto mt-4 flex gap-2`
- Social links: `inline-flex items-center justify-center rounded-full border border-[#f7f7f2]/90 px-3.5 py-1 leading-none`

**GSAP animation requirements:**

Define the rotation array exactly as:

```ts
const ROTATIONS = [-12, 8, -5, 10, -9];
```

Create `getCardPositions()` inside the effect or component. It should compute responsive horizontal card positions from the first card width:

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

Create `playVideo()` that calls `video.play()` and catches autoplay errors silently:

```ts
const playVideo = () => {
  const promise = video.play();
  if (promise) promise.catch(() => {});
};
```

**Timeline requirements:**

Inside the `useEffect` intro function:

- Play the video.
- Kill the loading loop.
- Compute layout with `getCardPositions()`.
- Set card z-index values from the computed layout.
- Create a GSAP timeline with `defaults: { ease: "power2.inOut" }`.
- Remove the loader in the timeline `onComplete` callback.
- Animate the loading bar quickly to `x: "245vw"`.
- Animate the loader upward with `yPercent: -100`, `duration: 1.5`, starting around `0.2` seconds.
- Animate all cards into the computed row positions at the same time as the loader exit, with `duration: 1.35` and `stagger: 0.08`.
- Add a label named `cardsSettled` after cards arrive.
- Expand the video card after `cardsSettled+=0.3` to full viewport using:

```ts
width: window.innerWidth,
height: window.innerHeight,
x: 0,
y: 0,
rotate: 0,
duration: 1,
ease: "power3.inOut",
zIndex: 12,
```

- Reveal text after video expansion in this order:
- Brand elements from `.brand .reveal > *`
- Description elements from `.description .reveal > *`
- Contact elements from `.contact .reveal > *`
- Navigation elements from `.nav .reveal > *`
- Use `yPercent: 0`, `power3.out`, and staggered durations around `0.72s` to `0.9s`.
- Overlap reveal groups slightly with negative offsets such as `-=0.4`, `-=0.5`, and `-=0.7`.

**React lifecycle details:**

- Run the intro only after the page and media are loaded.
- In React, this can be done by adding a `window.addEventListener("load", startIntro, { once: true })` inside `useEffect`.
- If `document.readyState === "complete"`, call `startIntro()` immediately instead of waiting.
- Clean up on unmount by removing the load listener, killing the loading loop, and killing the timeline.
- Use `gsap.context()` if desired to scope selectors to the component root.

**Responsive behavior:**

- The layout must be mobile-first and fully responsive.
- Under `760px`, stack the brand and nav vertically.
- Under `760px`, set media cards to `74vw` wide and `49vw` tall.
- The nav should span full width and space links evenly on mobile.
- The contact block should avoid fixed width on mobile.
- Keep all text readable on mobile.
- Do not introduce page scrolling; the app remains one fixed viewport.

**Visual and animation direction:**

- The intro should feel cinematic, minimal, editorial, and polished.
- Media cards should remain horizontally aligned on the same `y: 0` axis.
- The row should be centered around the video card.
- The video expansion must happen before final UI reveal.
- Final UI must always remain above the fullscreen video.
- Keep the dark overlay for readability.
- Do not add extra sections, routing, or complex state management.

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
