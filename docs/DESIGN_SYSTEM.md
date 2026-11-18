# SOM design system

The brand inputs are the official SOM logo, the executive-team graphic showing the new art direction, the five named palette colours, and ITC Avant Garde Gothic as the intended typeface. This document records the supplied direction. Confirm production values and files against the approved originals before implementation.

## Art direction

- Set expressive, geometric headlines that give each story a focal point. Keep body copy comfortable to read and make links and controls easy to recognise.
- Use a shared alignment grid. Let photographs and headlines vary in scale and placement as the content warrants. On narrow screens, stack compositions in reading order and set breakpoints where the content needs them.
- Frame authentic photographs of artists, rehearsals, performances, and venues when SOM has cleared their use. Keep credits with the images and choose crops that preserve the subject and context. Use the executive-team graphic to inform composition and palette.
- Use colour to establish hierarchy and draw attention to one main element at a time. Avoid generic SaaS patterns such as interchangeable feature cards and decorative badge rows.
- Keep motion brief and tied to an interaction or a specific editorial moment. Follow the [animation guidelines](ANIMATION_GUIDELINES.md).

Initial design targets are energy 3, rhythm 3, and motion 2. Large headlines and strong colour contrast set the energy. The layout can alternate between photo-led and type-led compositions. Short transitions and occasional editorial sequences keep motion focused.

## Token placeholders

These names are a starting point for implementation. Pending entries have no approved value in this document.

| Token | Brand input or intended role | Value |
| --- | --- | --- |
| `--color-brand-pink` | Pink | Pending approved colour |
| `--color-brand-near-black` | Near-black | Pending approved colour |
| `--color-brand-midnight-blue` | Midnight blue | Pending approved colour |
| `--color-brand-electric-blue` | Electric blue | Pending approved colour |
| `--color-brand-ice-cyan` | Ice cyan | Pending approved colour |
| `--color-surface` | Primary background | Pending palette mapping |
| `--color-text` | Primary readable text | Pending contrast testing |
| `--color-accent` | Editorial or interactive emphasis | Pending palette mapping |
| `--color-focus-ring` | Visible keyboard focus | Pending contrast testing |
| `--font-brand` | ITC Avant Garde Gothic | Pending licensed webfont files and approved weights |
| `--font-body` | Reading and interface text | Pending type test and approval |

## Brand assets and type

Use the supplied master logo and approved variants. Confirm clear space, minimum size, and allowed background pairings with SOM. Leave missing assets and specifications explicitly pending.

Obtain a valid webfont licence for the planned hosting and use before downloading, bundling, embedding, or redistributing paid font files. Use a system sans-serif stack for interim work. Test the intended weights, line breaks, and glyph coverage against the actual content languages before setting the type scale.

## Accessibility

Test the final foreground and background combinations against WCAG AA. Use at least 4.5:1 for normal text and 3:1 for large text and the visual cues needed to identify controls and their states. Check text over photographs at each crop and provide a solid backing when the image cannot support legibility. Provide visible keyboard focus and identify states with text or shape when colour alone would carry the meaning. [WCAG text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [WCAG non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

Support zoom, keyboard use, and touch without clipping text or hiding controls. Provide touch targets at least 44 × 44 CSS pixels. Use Lucide React for recognisable interface actions and give icon-only controls an accessible name.
