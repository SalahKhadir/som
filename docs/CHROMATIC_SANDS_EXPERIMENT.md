# Chromatic Sands

[Open the preview](http://localhost:3000/preview/chromatic-sands)

The preview uses the supplied React Bits Grainient component behind the official horizontal SOM logo and nonprofit caption. The shared homepage shell and cinematic intro retain their existing behavior. The public homepage keeps its video hero.

## Rendering and motion

The WebGL 2 field shader bends a 55-degree linear gradient with layered noise. The palette runs from Near Black through Ice Cyan, Electric Blue and Midnight Navy to Electric Pink. The canvas composites at 48% opacity over Midnight Navy to temper the highlights behind the cream lettering.

Flow is 0.8, silk shading is 0.35 and grain amount is 0.08, matching the supplied example. Speed is 0.52 for a slow drift. Shader time advances continuously without a repeating timeline or reset. Grain is fixed to the surface. The active renderer supplies the only grain visible in the hero. Pointer stirring, click swirls and the shader’s entrance effect are disabled.

The two-pass renderer calculates the color field at half the canvas width and height and applies grain at the final size, limited to one backing pixel per CSS pixel. Animation uses a frame callback without per-frame React state updates. The renderer suspends the loop offscreen or in a hidden tab. The preview adds no package dependency.

## Accessibility and fallback

The playback button pauses the field at its current phase. Reduced motion freezes the field automatically and hides the button. Changing the OS preference takes effect during the visit. Before WebGL is ready, or when JavaScript or WebGL is unavailable, the hero shows a static CSS gradient with the approved analog grain. Context loss returns the hero to this fallback. The foreground stays in the server-rendered document.

## Validation

Chromium 157 rendered the preview at 320, 390, 768, 1024, 1440 and 1920 CSS pixels. The heading image kept its proportions, the caption cleared the logo and the page fit the viewport. First and returning visits, pause/resume, live reduced-motion changes, context loss and JavaScript-disabled rendering were checked. The homepage still loaded its original video.

A four-second desktop trace at 4× CPU throttling recorded 43 field draws and zero main-thread Paint or Layout events during the measured interval. This was a software WebGL run in headless Chromium. It establishes that the shader moved without relayout; it does not measure physical GPU frame rate, power or thermal cost.

- [Desktop screenshot](chromatic-sands/desktop.png)
- [Mobile screenshot](chromatic-sands/mobile.png)
- [Nine-second real-time recording](chromatic-sands/motion.mp4)

## Removal and source

Remove `src/app/preview/chromatic-sands` to retire the preview. The notes and captures are under `docs/`. The component’s React Bits license is included beside its source.
