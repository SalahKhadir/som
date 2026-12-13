# SOM design system

The brand inputs are the official SOM logo, the executive-team graphic showing the new art direction, the five named palette colours, and ITC Avant Garde Gothic as the intended typeface. This document records the supplied direction. Confirm production values and files against the approved originals before implementation.

## Art direction

- Set expressive, geometric headlines that give each story a focal point. Keep body copy comfortable to read and make links and controls easy to recognise.
- Use a shared alignment grid. Let photographs and headlines vary in scale and placement as the content warrants. On narrow screens, stack compositions in reading order and set breakpoints where the content needs them.
- Frame authentic photographs of artists, rehearsals, performances, and venues when SOM has cleared their use. Keep credits with the images and choose crops that preserve the subject and context. Use the executive-team graphic to inform composition and palette.
- Use colour to establish hierarchy and draw attention to one main element at a time. Avoid generic SaaS patterns such as interchangeable feature cards and decorative badge rows.
- Keep motion brief and tied to an interaction or a specific editorial moment. Follow the [animation guidelines](ANIMATION_GUIDELINES.md).

Initial design targets are energy 3, rhythm 3, and motion 2. Large headlines and strong colour contrast set the energy. The layout can alternate between photo-led and type-led compositions. Short transitions and occasional editorial sequences keep motion focused.

## Official artwork

The homepage uses the supplied horizontal SOM logo for navigation and the pink social media logo for link previews. Browser tabs use the dedicated circular mark.

| Application | File | Placement |
| --- | --- | --- |
| Desktop and mobile navigation | `public/branding/logos/logo_BlackBG_web.png` (2000 × 695) | 114 CSS pixels wide on desktop, 84 on phones. The enclosing home link has an accessible name and a minimum 44-pixel target height. |
| Browser tab and search favicon | `src/app/icon.png` | SOM-supplied 2000 × 2000 RGBA PNG, moved from `public/branding/logos/icon.png`. Next.js serves it at `/icon.png` and emits the icon link from the App Router file. |
| Social preview | `src/app/opengraph-image.jpg` and `src/app/opengraph-image.alt.txt` | 1200 × 630 card from `public/branding/logos/logo_social_media.png`, with its gradient extended sideways so messaging apps can crop it without cutting the logo. Both Open Graph and Twitter/X use this card. |

Canonical links and sitemap entries default to `https://www.soundsofmorocco.com`. Set `SOM_SITE_URL` at build time to override the origin. Social images use the Vercel project's own production address, so link previews show this site's card before the domain moves.

The web component uses Next.js Image. Treat these sizes as working placements pending SOM's formal minimum-size and clear-space guidance. Keep the mark static on its own ground, including on a coloured study sheet.

## Colour tokens

The approved palette is defined in `src/app/brand.css`. Existing CSS color aliases resolve to these tokens.

| Token | Value | Homepage use |
| --- | --- | --- |
| `--som-pink` | `#FF0087` | Editorial accent on the organisation label (`/` slash delimiter) and active state |
| `--som-black` | `#01060C` | Cinematic intro curtain and assembly background |
| `--som-navy` | `#122658` | Unified canvas: Header, Hero, Organisation, Our Team, and Footer background |
| `--som-blue` | `#0F5FDC` | Official palette reserve for interactive highlights |
| `--som-cyan` | `#ADE4E7` | Echo outlines, section label, and focus indicators |
| `--som-cream` | `#FDFBE4` | Official logo neutral, primary text and footer social icons |

Use cream for text on the unified midnight navy ground, including the italic “of”. Reserve pink for accents on dark surfaces. Derive transparent borders from the palette.

## Remaining brand materials

The fonts directory under `public/branding/` is empty. Pending materials include licensed ITC Avant Garde Gothic webfont files with approved weights and web embedding terms, and a guide confirming logo spacing. The executive-team reference is under `public/branding/references/`.

## Accessibility

Test the final foreground and background combinations against WCAG AA. Use at least 4.5:1 for normal text and 3:1 for large text and the visual cues needed to identify controls and their states. Check text over photographs at each crop and provide a solid backing when the image cannot support legibility. Provide visible keyboard focus and identify states with text or shape when colour alone would carry the meaning. [WCAG text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [WCAG non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

Support zoom, keyboard use, and touch without clipping text or hiding controls. Provide touch targets at least 44 × 44 CSS pixels. Use Lucide React for recognisable interface actions and give icon-only controls an accessible name.

## Homepage typography and artwork

Arial and Helvetica carry the hero headline, navigation and sans-serif body copy. Georgia and Times New Roman retain the approved photo essay typography and italic display accents. The poster labels keep their monospace fallback.

The display roles read `--font-som-local`. To activate ITC Avant Garde Gothic, supply approved, web-licensed upright WOFF2 files for the regular, semibold and bold roles (CSS targets 400, 600 and 700). Confirm the actual weight names and mappings against the files and the licence. Load those files through `next/font/local` in `src/app/layout.tsx`, apply its variable class to `html`, and check the current line breaks and layout shifts with the new metrics. The serif italics and body copy keep their separate stacks.

## Approved direction: Midnight Editorial

The official homepage uses the approved **Midnight Editorial** art direction, unifying the entire canvas in `#122658` (Midnight Navy) across the Header, Hero, Organisation, Our Team, and Footer sections. This produces a continuous, seamless editorial canvas without disconnected background blocks or visual seams.

The public Midnight Editorial layouts use a single analog-grain background image on the shared Midnight Navy canvas. The approved 192 × 192 PNG at `public/branding/textures/grain.png` repeats at its native size and has a maximum pixel alpha of 10/255 (approximately 3.92%). Keep it static at its original density and opacity.

Page-level surfaces let the canvas show through. The grain paints behind content and focus indicators, and intentional solid surfaces such as the mobile menu panel, the cream logo strips and the Near Black intro curtain keep their own backgrounds. The production texture treatment uses no animated grain or halftone Shape 5 accent.

The hero cover pairs the large editorial headline with Echo, a static composition of 48 elliptical outlines in Ice Cyan (`#ADE4E7`) recalling the interrupted circle in the SOM mark. The prototype label strip (`GRAPHIC SCORE` / `ECHO`) is removed from the production homepage. The organisation description, heading-only Our Team section, and minimal footer follow the cover on the same continuous ground. The first-visit intro plays the SOM mark as an instrument on a `#01060C` Near Black curtain: strikes on the O release its sound waves, uncover the S and M, then open the curtain in echo rings while the mark lands on the hero logo. It runs about 2.5 seconds, closes on any key, tap or scroll, and is skipped with reduced motion.

The concept routes retain the interactive poster studies. Pulse, Fold and Echo change the graphic score after a radio selection. The artwork settles over 240 milliseconds and appears immediately with reduced motion.

### Unresolved dependencies for this direction

The display face uses the documented system fallback until licensed ITC Avant Garde Gothic files arrive. The Marrakech image illustrates musical heritage and carries its own historical caption and credit. SOM still needs to supply cleared documentary photography and caption material for its own work. The [homepage migration record](HOMEPAGE_CONTENT_MIGRATION.md) preserves the Phase 5 content sources for future use.
