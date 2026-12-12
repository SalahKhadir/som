# SOM v2 performance report

**12 December 2026 · Local production build, including the uncommitted motion and image work**

On a slow phone connection, the homepage now finishes its main content in about 3 seconds, down from 8 to 9. Desktop is fast on every page. Layout shift is zero on every page, and scrolling on Home and About stays at 60 frames per second.

## Phone, slow 4G: before and after the image work

| Page | Main content before | After | Rating now | First paint | Blocking time | Download before | After |
| --- | ---: | ---: | --- | ---: | ---: | ---: | ---: |
| Home, first visit | 9.0 s | 3.1 s | Needs work | 0.61 s | 65 ms | 1,786 KB | 590 KB |
| Home, returning | 8.1 s | 2.9 s | Needs work | 0.60 s | 65 ms | 1,608 KB | 538 KB |
| About | 0.6 s | 0.6 s | Good | 0.59 s | 83 ms | 674 KB | 412 KB |
| Journal | 2.9 s | 2.0 s | Good | 0.58 s | 66 ms | 824 KB | 523 KB |
| Article (Grammy) | 2.6 s | 2.0 s | Good | 0.59 s | 83 ms | 475 KB | 435 KB |
| Partners | 4.9 s | 2.8 s | Needs work | 0.59 s | 88 ms | 867 KB | 606 KB |
| Merch | 3.7 s | 2.3 s | Good | 0.53 s | 93 ms | 637 KB | 376 KB |
| Submit | 0.6 s | 0.6 s | Good | 0.59 s | 85 ms | 669 KB | 408 KB |

## Desktop now

| Page | First paint | Main content | Rating | Download |
| --- | ---: | ---: | --- | ---: |
| Home, first visit | 0.26 s | 0.66 s | Good | 756 KB |
| Home, returning | 0.26 s | 0.63 s | Good | 703 KB |
| About | 0.22 s | 0.22 s | Good | 442 KB |
| Journal | 0.24 s | 0.52 s | Good | 500 KB |
| Article (Grammy) | 0.22 s | 0.22 s | Good | 449 KB |
| Partners | 0.22 s | 0.22 s | Good | 503 KB |
| Merch | 0.20 s | 0.48 s | Good | 407 KB |
| Submit | 0.23 s | 0.23 s | Good | 435 KB |

“Main content” is Largest Contentful Paint (LCP): when the largest visible item finishes appearing. Up to 2.5 s is rated good and over 4 s is poor. Blocking time under 200 ms is good. [Web Vitals thresholds](https://web.dev/articles/vitals)

## Images changed

| Image | Before | After | Change |
| --- | ---: | ---: | --- |
| Homepage artwork, desktop | 488 KB | 241 KB | Recompressed at the same dimensions |
| Homepage artwork, phones and portrait tablets | 488 KB | 68 KB | `landing-portrait.webp`, a centre crop at the same resolution. These screens never showed the sides. |
| Paper background | 347 KB | 84 KB | Recompressed at the same dimensions |
| Intro logo | 177 KB | 52 KB | `mark.webp`, a lossless 1200 px copy of the official PNG, which is unchanged |

The photographic files use WebP quality 86. Quality 70 was smaller but smeared the grain. Screenshots of Home at four sizes, Partners on a phone and Merch on desktop differ from the originals by about 1 level in 255 per colour on average. The previous files remain in Git history.

## Image loading changed

- **Grammy cover:** the page told phones the cover filled 92% of the screen on the Journal and 85% in the article. It shows at about 53% and 66%. The test phone now downloads 75 KB instead of 114 KB. Both pages request the same file, so the cover is already loaded when it moves from one to the other.
- **Team portraits:** the homepage loaded nine straight away. The test phone and desktop now load one. The rest load when the section is about one screen away: five in total on phones, seven on wider screens, then more as the carousel is used. On slow 4G, they were ready when the section scrolled into view.

## What is left

| Priority | Finding | Next step |
| --- | --- | --- |
| 1 | Home and Partners are 0.3 to 0.6 s over the 2.5 s target on slow 4G. The paper background is the last large item on both. | Check on real phones before doing more. Text and navigation appear in about 0.6 s. |
| 2 | Each page downloads about 225 to 240 KB of JavaScript. | Blocking time is within target, so this can wait. |
| 3 | Files in `public/` are sent with `max-age=0`. | Set a cache lifetime on the host. |

## Animation smoothness

Measured at 390 × 844, at normal speed and with the processor slowed four times.

| Moment | Normal | Slowed 4× |
| --- | --- | --- |
| Intro | 60 fps | 56 fps, longest frame 150 ms |
| Scrolling Home and About | 60 fps | 60 fps |
| Changing pages | 60 fps | 60 fps |

The intro can still hitch once on a slow phone. The cause was not isolated.

## How it was measured

- Next.js production server on this computer, in headless Chromium. Each page was loaded three times with an empty cache, and the tables show medians.
- Phone: 390 × 844 at 3× density, 1.6 Mbps, 150 ms latency, processor slowed four times. Desktop: 1440 × 900, 10 Mbps, 40 ms latency.
- “First visit” plays the intro. “Returning” skips it, still with an empty cache.
- Phone tests recorded the screen while loading. Without that, headless Chromium sometimes logged the homepage background about four seconds after it was visible on film.
- The first version of this report listed blocking times up to 237 ms. Repeat runs of the original images gave 71 to 104 ms, so the earlier figures probably reflect other activity on the computer.
- These are lab results. They do not include Vercel's network, real phones, Safari, or response to taps (INP). Lighthouse was not installed, so there are no Lighthouse scores.
