# SOM scroll story

[Open the local preview](http://localhost:3000/preview/scroll-story)

Scroll from the hero into Organisation and back. The large SOM wordmark moves into the smaller mark’s space beside the heading. On phones, its destination is the slot above the heading. The browser uses its ordinary document scroll throughout.

## Design and implementation

The brief attachment contained text only. The current homepage provided the visual baseline. The preview renders the same `HomeContent`, `ChromaticSandsHero`, navigation, intro, team carousel and footer. The preview and homepage now share the controller in `src/app/_scroll-story/`. The route exports `noindex, nofollow` and has no link in public navigation.

The visible travelling mark **is the original image inside the hero heading**. Its parent heading reserves the source rectangle, and the original decorative Organisation image reserves the destination rectangle. While the journey is active, the destination has `visibility: hidden`. The hero allows its image to paint across the section boundary while the separate atmospheric field retains its own clipping. The image ignores pointer events. Its existing alternative text gives the heading its accessible name.

The [route](../src/app/preview/scroll-story/page.tsx) composes the homepage and sets its metadata. The [scroll controller](../src/app/_scroll-story/scroll-story.tsx) measures the anchors and updates the mark. The [scoped stylesheet](../src/app/_scroll-story/scroll-story.module.css) handles clipping, header transitions and fallback navigation.

### Scroll mapping

The experiment measures the heading and destination in the same viewport coordinate system. Subtracting origins cancels out the current document scroll. Width ratio gives the uniform final scale, with the transform origin at the image’s top left. Only the image is transformed, so reading the heading’s rectangle always yields its untransformed position.

- The journey starts at the top of the page. It finishes when the destination’s top reaches 34% of the viewport height. Clamping progress there lets the landed image scroll away with Organisation.
- During the first 15%, the mark travels with its original heading. The caption recedes between 2.5% and 19%, clearing the path before the mark crosses its text. From 15% to 100%, a smoothstep interpolates translation and scale. Reversing the scroll position retraces the same path.
- The atmospheric field scales from 1 to 1.055 across the journey. The sand animation continues underneath. The Organisation heading, paragraphs and Team content retain their existing presentation.
- Measurements run on setup, observed element resizes, viewport resize, completed font loads and page restoration. Scroll updates use cached geometry, write transforms and caption opacity, and bypass logo updates past the endpoint. The preview excludes the moving hero and header from browser scroll anchoring. This corrected a 13px drift seen during mobile refresh testing.

### Header and intro

The shared header uses its existing overlay dimensions and controls. On the enhanced preview it becomes fixed. It hides after 36px of accumulated downward travel and returns after an 18px retreat from the latest high point. Within 48px of the top it is always visible. It translates vertically over 280ms. A navy backing maintains link contrast when it reappears farther down the page.

A hidden header is inert. Tab reveals it before the browser advances focus. Focus inside the header or an expanded mobile menu keeps it visible, including while scrolling. The existing menu owns Escape and focus restoration.

The original intro owns its curtain and session flag. On a first visit the controller waits for the curtain’s close event before measuring. A skipped intro starts at the browser’s current scroll position. The preview adds no scroll lock, snap points or extra page height.

### Motion references

The installed Motion for React version is 14.14.0. The preview uses `useScroll`, `useMotionValueEvent` and the `transform` interpolation utility. Its scroll callback updates the existing image and field directly, without a React state update per frame.

- The hide-header source uses vertical scroll changes to choose a header state. SOM adds separate reveal and hide thresholds and keyboard/menu conditions. [Hide Header example](https://motion.dev/examples/react-scroll-hide-header) · [Scroll direction guide](https://motion.dev/docs/react-scroll-animations) · [useMotionValueEvent](https://motion.dev/docs/react-use-motion-value-event)
- The public zoom example and tutorial show a background layer moving independently of hero content. SOM measures its existing sections and scales only the atmosphere. The complete zoom example source is paid. The preview uses an original implementation based on the public material. [Scroll Zoom Hero](https://motion.dev/examples/react-scroll-zoom-hero) · [useScroll](https://motion.dev/docs/react-use-scroll) · [useTransform](https://motion.dev/docs/react-use-transform)
- Shared layout animation interpolates between rendered layouts. Here the two layout slots coexist throughout, and the browser can stop or reverse at any pixel. A single image with direct interpolation gives each scroll offset one position. Spring smoothing would introduce lag at reversals. [Layout animations](https://motion.dev/docs/react-layout-animations) · [useSpring](https://motion.dev/docs/react-use-spring)

## Browser validation

Chromium 153 on Linux, device scale factor 1. Positions below are CSS pixels relative to the viewport. Each strip shows 0%, 25%, 50%, 75% and 100%, left to right. The CSV also gives scroll offset, height, scale and target bounds at every sample. [All 30 measurements](scroll-story/positions.csv)

| Viewport | Source x, y, width | Destination x, y, width at landing | Five-frame capture |
| --- | --- | --- | --- |
| 320 × 740 | 35.2, 278.5, 249.6 | 20, 251, 96 | [320px](scroll-story/320.webp) |
| 390 × 844 | 42.9, 325.9, 304.2 | 20, 286, 96 | [390px](scroll-story/390.webp) |
| 768 × 1024 | 134, 365.8, 500 | 34.5, 348, 120 | [768px](scroll-story/768.webp) |
| 1024 × 768 | 262, 251.3, 500 | 46.1, 260.2, 160 | [1024px](scroll-story/1024.webp) |
| 1440 × 900 | 470, 298.8, 500 | 64.8, 306, 208 | [1440px](scroll-story/1440.webp) |
| 1920 × 1080 | 710, 376.3, 500 | 232, 367, 208 | [1920px](scroll-story/1920.webp) |

The acceptance tolerance was 1px on each of x, y, width and height. All six landings passed. The largest discrepancy was 0.30px, in image height at 320px. The same hero image DOM node persisted at every step. All samples passed the horizontal-overflow check.

Each video plays 61 browser captures at 12 frames per second, travelling down, holding at the destination and returning to the starting mark. The capture script checked the actual scroll offset for every frame. [Desktop journey](scroll-story/desktop.mp4) · [Mobile journey](scroll-story/mobile.mp4)

### Interaction and accessibility checks

- Slow downward travel, fast movement to and beyond the destination, reversing midway, returning to zero and resizing from desktop to phone during the journey.
- First visit with the full intro and subsequent visit with the intro skipped. Reload and Back restored a tested 340px scroll offset on mobile. Forward returned to About.
- Keyboard skip-to-content, Tab into header navigation, retaining focus when scrolling, menu expanded during scrolling, Escape closing the menu and returning focus to its button.
- Reduced motion tested both on initial load and after changing the preference. Both static logos occupy their original slots, the background has no scroll zoom and navigation follows the original layout.
- With JavaScript disabled both logos and the text render in the initial HTML. A CSS-only mobile row exposes the navigation links for keyboard and touch. Following About worked. The decorative background stays still.
- The hero, header and Organisation geometry at rest matched the homepage in desktop and mobile comparisons. No browser console errors or hydration errors appeared in the verification flow. The development browser emitted a Next Image sizing warning about the existing SOM asset.

## Performance and technical checks

One 4.2-second down-and-back run per route and size, with Chrome timeline tracing, the existing WebGL field active and software GPU rendering. The phone viewport used 4× CPU throttling. Frame times are requestAnimationFrame intervals; long tasks and layout shifts come from browser performance observers.

| Viewport and route | Median frame | 95th percentile | Long tasks | Layout shifts (CLS) |
| --- | ---: | ---: | ---: | ---: |
| 390 × 844, homepage | 16.7ms | 33.4ms | 0 | 0 |
| 390 × 844, preview | 16.7ms | 33.4ms | 0 | 0 |
| 1440 × 900, homepage | 66.6ms | 116.6ms | 1 | 0 |
| 1440 × 900, preview | 66.6ms | 133.3ms | 0 | 0 |

The mobile preview recorded one interval above 50ms. Both preview traces reported two layout passes over the full run. Desktop software rendering was slow on both routes. These measurements cover headless Chromium; physical mobile GPUs and Safari remain unverified. The recordings illustrate geometry and reversal. Use the trace measurements for frame pacing.

TypeScript, repository lint and a production build in a temporary copy passed. Next prerendered the preview as static HTML. Initial JavaScript script tags in that build totalled 254,808 bytes for the preview and 250,924 bytes for the homepage when each chunk was gzip-compressed separately. The preview adds 3,884 bytes by that measure. No dependencies were added. The local build used Next’s localhost metadata base because a production site URL was unset.

## Homepage promotion

The [homepage](../src/app/page.tsx) uses the same scroll controller as the preview. It also gives the Organisation heading a two-line entrance, with a 90ms delay on the italic line, and slides the Team heading in from the left. Motion’s viewport observer triggers each heading once. The text is rendered on the server, and the entrance transforms apply only when the visitor allows motion. [Section heading component](../src/app/_scroll-story/section-heading-line.tsx) · [Motion scroll animation guide](https://motion.dev/docs/react-scroll-animations)

The evidence above describes the experiment before promotion. Removing the preview route leaves the homepage controller intact.
