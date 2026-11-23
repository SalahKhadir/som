# Kinetic typography for Midnight Editorial

Compare the [approved homepage](http://localhost:3000/) with the [local typography preview](http://localhost:3000/preview/kinetic-type). Both render the same homepage content. Only the preview supplies animated lines. It has `noindex, nofollow` metadata and no public navigation link. Anyone with the URL can open it.

## Choreography

The second line of the masthead starts a tenth of a second after “Sounds.” The pause gives the italic “of” a distinct entrance alongside “Morocco” while keeping the two words together. The Organisation heading echoes that rhythm at a smaller scale. The team title gets a single beat before the portraits. Echo, the pink slash, and the portraits keep their existing treatment.

| Heading | Trigger | Travel | Duration per phrase | Second phrase |
| --- | --- | ---: | ---: | ---: |
| Sounds / *of* Morocco | Curtain closes, or first paint on a returning visit | 26 px | 840 ms | +100 ms |
| Rooted in culture. / *Driven by sound.* | First 20% intersection | 18 px | 640 ms | +80 ms |
| OUR TEAM | First 20% intersection | 18 px | 640 ms | Single phrase |

All three use `cubic-bezier(0.19, 0.8, 0.24, 1)`. A moving bottom clip trims the descending edge of the starting pose. Opacity goes from 0.78 to 1 so the reader can follow the words immediately. The clip gives the italics room on both sides and expires at the end of the animation. The existing line break and block italic define the phrases. At 320 px, “Rooted in culture.” wraps inside its phrase and moves together.

## Implementation and removal

| File | Role |
| --- | --- |
| `src/app/page.tsx` | Keeps the homepage entry and its canonical metadata. |
| `src/app/home-content.tsx` | Renders the shared homepage. Its optional server-rendered `Line` component defaults to a React fragment. |
| `src/app/concepts/final/experimental-editorial.tsx`, `src/app/home-team.tsx` | Apply the supplied wrapper to the existing headline text. |
| `src/app/preview/kinetic-type/page.tsx` | Supplies the styled line component and the preview metadata. |
| `src/app/preview/kinetic-type/kinetic-preview.tsx` | Uses one IntersectionObserver for the two section headings. Each heading is unobserved on entry. The effect cleans up on unmount or a change to reduced motion. |
| `src/app/preview/kinetic-type/kinetic.module.css` | Owns the timing, clip, transform, opacity and curtain selector. Line boxes reserve their final space throughout the reveal. |

Open the preview URL to enable the experiment for a visit. Remove `src/app/preview/kinetic-type/` to retire it. The shared homepage can continue using its default fragment. The screenshots and this review note live under `docs/`.

## Intro and accessibility

The existing dialog sets its `open` attribute during HTML parsing. While it is open, a scoped CSS sibling selector holds the hero's animation at its starting pose. Closing the dialog releases the hero on the same style update. The section observer starts on the native `close` event, or starts immediately when the dialog is already closed. This covers normal completion, early closure, and the existing session-storage bypass without a second intro clock.

The server renders one H1 and two editorial H2s with the original text, emphasis and IDs. Only text sits inside a mask. The motion rules require both scripting and a no-preference motion setting. With JavaScript disabled or reduced motion selected, the headings are immediately readable. A live change to reduced motion removes the keyframes and reveals the final type. Before hydration, section headings retain their readable resting state until the observer is available.

## Local validation

Verified in Chrome 157.0.8103.38 on Linux against the existing development server. The reference was captured before editing, on `main` at `6639505`.

| Check | Result |
| --- | --- |
| Responsive layout | At 320, 390, 768, 1024, 1440 and 1920 px, every heading box and every word rectangle matched the reference. Document width matched the viewport. |
| Static comparison | At 390 and 1440 px, reduced-motion viewport captures and section-heading crops matched the pre-edit screenshots pixel for pixel. Full-page captures of the two routes matched with all portraits decoded. The Next dev indicator was hidden for both captures. |
| First visit and scroll | Hero lines stayed paused behind the open curtain. Each line ran once after eligibility. Re-entering the sections did not restart them. No heading animations remained active at rest. Recorded layout shift was zero at all six widths, including the 390 px run with 4× CPU throttling. |
| Interrupted and returning visits | Closing the dialog early released the hero. Reloading during the curtain bypassed it via the existing session flag. A subsequent visit and ordinary Back navigation displayed the homepage. |
| Accessibility | Chrome exposed each full heading name once, including with JavaScript disabled. Text selection, keyboard skip to main, menu open, Escape to dismiss the menu, and live motion-preference changes passed. |
| Build and diagnostics | TypeScript and ESLint passed. The isolated Next production build prerendered both routes. Its existing metadata warning used localhost for social images because `SOM_SITE_URL` was unset. The six-width comparison produced no console errors or hydration mismatches. |

The production HTML references 434 more gzipped bytes of initial JavaScript on the preview than on the homepage (1,001 additional bytes before compression). The build combines the locally scoped motion rules into a shared stylesheet. Those rules occupy 749 minified bytes. The homepage renders none of the matching line classes. The experiment uses CSS keyframes and the native observer, with no additional dependency, scroll listener, per-frame React work or text measurement.

### Review frames

The hero frames show the page after the curtain closes, at 0 ms, 260 ms and rest. Each section strip reads from top to bottom at 0 ms, 190 ms and rest. The browser animations were paused and sampled for reproducible intermediate frames.

| Viewport | Hero start | Hero in motion | Hero at rest | Section strips |
| --- | --- | --- | --- | --- |
| 390 × 844 | [Initial](kinetic-type/hero-390-initial.webp) | [260 ms](kinetic-type/hero-390-mid.webp) | [Rest](kinetic-type/hero-390-rest.webp) | [Organisation](kinetic-type/organisation-390.webp) · [Our Team](kinetic-type/team-390.webp) |
| 1440 × 900 | [Initial](kinetic-type/hero-1440-initial.webp) | [260 ms](kinetic-type/hero-1440-mid.webp) | [Rest](kinetic-type/hero-1440-rest.webp) | [Organisation](kinetic-type/organisation-1440.webp) · [Our Team](kinetic-type/team-1440.webp) |

### Known limits

- The normal-motion resting capture matched the reference at 1440 px. At 390 px, one edge pixel on the Organisation italic differed by four blue-channel levels. Its word and heading coordinates matched exactly. The reduced-motion comparison was pixel-identical.
- This checkout's intro has no explicit skip button or Escape handler. Early dismissal was exercised through the dialog's native `close()` method and an interrupted reload. Escape dismissal applies to the mobile menu.
- Both the approved and preview routes reproduced a history issue in the development server. Use “Skip to content,” open About, then press Back. The URL can return to `#main` while About remains visible. The same round trip without the fragment restored the correct page.
- During an interrupted navigation Chrome also requested the conventional `/favicon.ico` and received a 404. The application declares its icon through `src/app/icon.png`. This fallback request was the only console error observed in the motion tests.
- Validation used desktop Chromium, including mobile viewport and CPU emulation. Physical phones, other rendering engines and screen-reader speech output remain unverified.
