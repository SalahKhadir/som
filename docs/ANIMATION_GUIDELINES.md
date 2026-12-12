# SOM animation guidelines

Use motion to acknowledge an action, explain a change in state, or direct attention to a specific editorial moment. Describe that purpose and the reduced-motion behaviour before building an effect.

## Technology selection

| Need | Use |
| --- | --- |
| Simple hover, focus, press, or opacity transitions | CSS transitions or keyframes. |
| Component enter and exit, layout changes, or gesture feedback | Motion for React from the existing `motion` dependency. Keep client boundaries around the components that need them. |
| Coordinated, multi-step timelines or specialised SVG animation | Anime.js. Scope each sequence to its component and clean it up on unmount. |
| An example for a specific interaction | Consult React Bits or Motion Primitives selectively. Evaluate the exact component before adopting any code. |
| Interface icons | Lucide React. Use CSS or the owning animation engine if an icon needs to move. |

Give each element's animated properties a single owner. Retain simple CSS when it meets the interaction's needs. Review any new dependency, client bundle cost, and licence before adding it. [Motion accessibility guide](https://motion.dev/docs/react-accessibility) · [SOM reference library](ANIMATION_REFERENCES.md)

## Interaction and reduced motion

- Honour `prefers-reduced-motion` in CSS and in JavaScript. Use Motion's reduced-motion controls or check the media preference before starting an Anime.js sequence. Disable non-essential transforms, looping effects, and scroll-linked motion. Show the final state immediately, or use a brief opacity change when it helps communicate the state.
- Keep links, scrolling, focus, and keyboard input available throughout the transition. Use semantic controls, preserve focus on state changes, and give touch and keyboard users the same actions available on hover.
- Keep the DOM reading order and accessible names stable during visual changes. For split or morphing text, expose the final meaningful text once and hide decorative copies from assistive technology. Keep content visible when scripts fail or animation is disabled.
- Avoid excessive particle effects, repeated scroll reveals, and motion that delays navigation or takes control of scrolling. If movement runs longer than five seconds, provide a pause control.

## Responsive and performance checks

- Adapt motion to the content and available space. Check narrow, intermediate, and wide layouts with touch and keyboard. Keep animated elements inside their layout and retain usable controls when an effect is simplified.
- Prefer `transform` and `opacity` for movement and fades. Reserve space for media, avoid per-frame layout work where possible, and stop timers or animation loops when the component leaves the page.
- Test the production build on a representative phone and desktop. Use a browser performance trace with CPU throttling to look for dropped frames, long tasks, layout shifts, and slow input. Check the route's client bundle before and after adding an effect.
- Test reduced motion before load and after changing the preference. Exercise keyboard focus, touch, rapid toggling, and leaving the route mid-animation. Record the device, browser, and measured result. Simplify effects that cause visible jank or interfere with the task.

## Motion in use: struck, then ringing

Site motion comes from the SOM mark, where the O reads as a drum with sound waves leaving it. Something is struck, then it rings out or uncovers type. Entrances play once. Each page has one lead idea, and every effect below is removed under `prefers-reduced-motion`.

| Where | Motion | Source |
| --- | --- | --- |
| First visit | Strikes on the O open the homepage in echo rings. | `src/components/intro/` |
| Page changes | Echo rings cover and reveal from the link that was used. Entrances on the next page wait for the reveal. | `src/components/page-curtain.tsx`, `src/components/echo.ts` |
| Headings | Type is uncovered from the left: `.sound-in` on arrival, `SectionHeadingLine` on scroll. | `src/app/globals.css`, `src/app/_scroll-story/` |
| Home | Team portraits fan out from one stack. The carousel controls ring outward. | `src/app/team-carousel.tsx` |
| About | The mark sends out rings when it lands beside a chapter. | `about-shape-journey.tsx` |
| Journal | A cover travels from the index to its article and back. Artist photographs are uncovered by scrolling. | `blog/sleeve.ts`, `journal.module.css` |
| Partners | The drum shape sends out its two waves. Scrolling drives the logo strips faster. | `partners.module.css`, `logo-loop.tsx` |
| Merch | “Drop” falls, lands and sends out rings. | `merch.module.css` |
| Submit | Level bars run while a demo is sending. The button rings when it is sent. | `submit.module.css` |
| 404 | The number slips in and out of tune, then holds. | `not-found.module.css` |

Use `echoClip` or the two heading treatments for new work before adding another effect. Journal links use `transitionTypes={["journal"]}`, and other internal links use `CurtainLink`.
