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
