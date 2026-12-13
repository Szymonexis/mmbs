# Motifs

The hand-drawn layer that makes the site look like a sheet of paper corrected in pencil: red scribbles and arcs under headlines, blue dot grids behind illustrations, and a few doodles floating behind every page. Each file is the site's own drawing, copied from its source. The scribbles and the loop were already SVG (data URIs, inline `<svg>`). The doodle icons are the exact Lucide nodes. The arc and the CSS dot grids are redrawn 1:1 from their CSS and checked pixel for pixel against it (antialiasing differences only); the share card's grid is the hero grid at 2×, as `open-graph.md` specifies.

Inks: `color-mmbs-red` (`#c7263b`, 5.45:1 on `color-paper`) for pencil marks and `color-mmbs-blue` (`#1123af`) for ink. The files carry their ink as a literal fill or stroke, because an `<img>` cannot inherit `currentColor`. Use the file whose ink you need; never recolour a motif outside the red/blue pair.

## Files

| File                            | Motif                                                          | Ink                           | Source                                                              |
| ------------------------------- | -------------------------------------------------------------- | ----------------------------- | ------------------------------------------------------------------- |
| `scribble-underline.svg`        | Double pencil stroke under section titles, 420×13              | red                           | `--scribble-underline`, `src/app.css:18`                            |
| `scribble-underline-single.svg` | Single stroke under the services hero emphasis, 500×11         | red                           | `src/routes/services/+page.svelte:115-121`                          |
| `arc-underline.svg`             | The pencil arc under a display title's emphasis, 464×10        | red                           | `.display-title em::after`, `src/app.css:89-98`                     |
| `scribble-hero.svg`             | The wavy stroke drawn under the home hero illustration, 170×54 | red                           | `src/routes/HeroMotion.svelte:59-61`, `:396-416`                    |
| `dot-grid-hero.svg`             | Faded dot field behind the home hero, 614×624                  | blue at 0.2 (`color-blue-20`) | `.hero::before`, `src/routes/+page.svelte:188-200`                  |
| `dot-grid-services.svg`         | Dot fill of the services hero blob, a 130×130 swatch           | blue at 0.13                  | `.offer-art::before`, `src/routes/services/+page.svelte:137-146`    |
| `dot-grid-og.svg`               | Dot layer of a share card, 1200×630: the hero grid at 2×       | blue at 0.2 (`color-blue-20`) | `open-graph.md`, Background; from `src/routes/+page.svelte:195-196` |
| `doodle-loop.svg`               | Looping pencil spiral, 80×80                                   | red                           | `BackgroundDoodles.svelte:13-17`                                    |
| `doodle-wave.svg`               | Wavy line, 150×45                                              | blue                          | `BackgroundDoodles.svelte:10-12`                                    |
| `doodle-dot-patch.svg`          | 5×5 patch of dots, 70×70                                       | red                           | `.dots`, `BackgroundDoodles.svelte:69-77`                           |
| `doodle-code-xml.svg`           | Lucide `CodeXml`, 24×24                                        | blue                          | `BackgroundDoodles.svelte:6`                                        |
| `doodle-brackets.svg`           | Lucide `Brackets`, 24×24                                       | red                           | `BackgroundDoodles.svelte:7`                                        |
| `doodle-x.svg`                  | Lucide `X`, 24×24                                              | blue                          | `BackgroundDoodles.svelte:8`                                        |

All `BackgroundDoodles.svelte` references are in `src/lib/BackgroundDoodles/`.

## Underlines

Three marks underline text. Each has one job, so don't swap them.

- **`scribble-underline.svg`: section titles (h2) and the 404 numeral.** Two strokes: a 3.1px main line and a 1.35px echo at 65% opacity, both with round caps. The site sets it as a background: `.section-title::after` is a 13px-high box from 3px left of the title to 8px past its end, at its bottom, under 17px of title padding (`src/app.css:100-118`). The 404 numeral uses an 18px-high box (`src/lib/NotFound/NotFound.svelte:58-66`). The SVG keeps its aspect ratio, so in a box narrower than 420:13 it scales down evenly and centres vertically: a short title gets a slightly shorter, thinner scribble. The share card takes the arc instead (`open-graph.md`).
- **`arc-underline.svg`: the emphasis line of every `.display-title` (page h1).** A crescent 3px thick at its middle that tapers to nothing at both ends. In CSS it is a 10px-high box with a 3px `color-mmbs-red` top border and `border-radius: 50%` (`radius-round`), set `bottom: -8px` and spanning the emphasis. The file draws the same shape as two half-ellipses on one centre: outer radii W/2 × 5, inner radii W/2 × 2. It is drawn at 464px, the width of the FAQ hero's "Za chwilę będzie." at a 1440px viewport. It has `preserveAspectRatio="none"`: stretch it to the text's width and keep it 10px high, and the curve stays exact. Used by the portfolio and FAQ heroes. `open-graph.md` gives its share-card use at 2×.
- **`scribble-underline-single.svg`: the services hero only.** `.offer-title em::after` swaps the arc for this single 3px stroke (11px high, `0 0 / 100% 100%`, `src/routes/services/+page.svelte:115-121`), under "My dowozimy resztę." / "We deliver the rest.". It is a page-scoped override, not a third default.

### The arc's other uses (CSS only, no file)

| Where                         | Box                                                        | Stroke                                                                                            | Placement and motion                                                                                                 | Source                                           |
| ----------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| Nav link, hovered or current  | the link plus 5px each side, 8px high                      | 3px red top border, plus a thinner echo in `color-red-65` from a 174° `linear-gradient` (48%-63%) | `bottom: -5px`, `rotate(-1deg)`; grows from `scaleX(0)` from the left in 0.22s `cubic-bezier(0.2, 0.75, 0.25, 1.15)` | `src/lib/Header/Header.svelte:144-168`           |
| Contact form, top edge        | 34% of the form wide, 12px high, filled with `color-paper` | 3px red top border                                                                                | `top: -9px; left: 9%`, `rotate(-2deg)`; the paper fill breaks the form's blue border under it                        | `src/lib/ContactForm/ContactForm.svelte:202-213` |
| Team card, top edge           | 68 × 7px                                                   | 3px red top border                                                                                | `top: -4px; right: 16%`, `rotate(-2deg)`                                                                             | `src/routes/+page.svelte:530-540`                |
| Services process heading (h2) | full width, 3px high                                       | a red fill with `border-radius: 50%`, a pencil line rather than a crescent                        | `bottom: -10px`, `rotate(-1deg)`                                                                                     | `src/routes/services/+page.svelte:466-476`       |

## Hero scribble

`scribble-hero.svg` is the red wave at the foot of the home hero illustration: a 4px round-capped stroke, placed `bottom: 1%; left: 8%; width: 32%` over the art (z-index 2). It is never static on the site. `stroke-dasharray: 240` with `drawScribble` (4.5s ease-in-out, infinite) draws it in, holds it from 35% to 75% of the cycle, then wipes it out forwards (`stroke-dashoffset` 240 → 0 → −240, `HeroMotion.svelte:475-488`). The stroke scales with the art: up to about 4.9px when the art is 650px wide. Under `prefers-reduced-motion` the animation is off and the stroke shows whole.

## Dot grids

Dots are translucent blue on paper, one dot centred in each square tile. The site draws them with `radial-gradient(<colour> <r>, transparent <r>)` repeated on the tile size. The files are whole numbers of tiles, so they repeat seamlessly at their own size.

| File                    | Tile | Dot radius | Colour                      | Where                                                                                                                                                                                                                                                                                                                               |
| ----------------------- | ---- | ---------- | --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `dot-grid-hero.svg`     | 16px | 1.2px      | `color-blue-20`             | Home hero, behind the illustration: `top: 8%; right: -5%; width: 48%; height: 82%`, faded by `mask-image: radial-gradient(ellipse, #000 20%, transparent 72%)`. Drifts two tiles right and one down every 12s, linear (`dotDrift`, `+page.svelte:702-706`). The file is the field as measured at 1440px (614 × 624), mask included. |
| `dot-grid-services.svg` | 13px | 1px        | blue at 0.13 (one-off tint) | Inside the services hero blob (`inset: 10%`, `rotate(-5deg)`, 3px blue border, radius `43% 57% 48% 52% / 58% 41% 59% 42%`, breathing with `blobBreathe` 7s).                                                                                                                                                                        |
| `doodle-dot-patch.svg`  | 13px | 1.5px      | `color-mmbs-red`            | The background doodle patch, 70×70 (below).                                                                                                                                                                                                                                                                                         |
| `dot-grid-og.svg`       | 32px | 2.4px      | `color-blue-20`             | A share card's full-canvas layer, under the card: `dot-grid-hero.svg`'s grid at 2×, unmasked (`open-graph.md`, Background). Drawn as `DOT_PATTERN` in `src/lib/server/og/og-image-element.ts`.                                                                                                                                      |

Single dots mark a corner: one 1px dot of blue at 0.09 on the contact form, 26px from its right edge and 24px from the top (`ContactForm.svelte:195-197`), and one at 0.08 on each team card, 24.5px from its left and bottom edges (`+page.svelte:520-523`). Draw these in CSS; they have no file.

## Background doodles

`BackgroundDoodles` is a fixed, full-viewport layer under every page's content (`z-index: 0`, `pointer-events: none`, `aria-hidden="true"`), rendered by the root layout. Each doodle sits at **opacity 0.1** and floats on `backgroundFloat`: 12s ease-in-out, infinite, up 10px with a 3° turn at the midpoint (`BackgroundDoodles.svelte:29-34`, `:103-114`). Staggered negative delays keep them out of step. The files are drawn at full ink. Apply the 0.1 yourself.

| File                   | Ink  | Size on the site       | Position                | Tilt | Delay | Source   |
| ---------------------- | ---- | ---------------------- | ----------------------- | ---- | ----- | -------- |
| `doodle-loop.svg`      | red  | 65px wide              | `top: 7%; right: 4%`    | -    | −8s   | `:87-93` |
| `doodle-dot-patch.svg` | red  | 70 × 70px              | `top: 33%; right: 1%`   | -    | −4s   | `:69-77` |
| `doodle-code-xml.svg`  | blue | 29 × 29px              | `top: 47%; right: 2.5%` | 8°   | −2s   | `:42-49` |
| `doodle-wave.svg`      | blue | 110px wide (33px high) | `top: 61%; left: 1%`    | -    | −6s   | `:79-85` |
| `doodle-x.svg`         | blue | 30 × 30px              | `top: 73%; right: 4%`   | -    | −7s   | `:61-67` |
| `doodle-brackets.svg`  | red  | 30 × 30px              | `bottom: 16%; left: 2%` | −7°  | −5s   | `:51-59` |

- At 600px and below the three Lucide doodles are hidden (`:116-122`). The loop, the wave and the dot patch stay.
- The wave and the loop have a 3px stroke in their own viewBox units with round caps (`:95-101`), so the line thins as they shrink: about 2.2px for the wave at 110px and 2.4px for the loop at 65px. The Lucide doodles keep Lucide's 2px stroke on the 24px grid, about 2.5px at 29-30px.
- Never over the share card: `open-graph.md` keeps doodles off it.

## Do

- Use a motif to mark, not to decorate: a scribble or arc under one emphasis, dots behind one illustration, doodles only in the background layer.
- Keep the red marks red and the dot grids blue and translucent. Keep doodles at opacity 0.1, behind content.
- Stretch the underlines to the text they mark (`width: 100%` of the emphasis or title). Keep their heights: arc 10px, section scribble 13px, services scribble 11px.
- Let them move as the site does (draw-in, drift, float), and make sure each still reads when `prefers-reduced-motion` stops the animation.

## Don't

- Don't redraw or "clean up" a stroke. The wobble is the point. Copy these files or their source SVGs.
- Don't put two underlines on one line of text, and don't use the section-title scribble under an h1 emphasis or the arc under an h2.
- Don't fill a motif, add a shadow to it, or set it in `color-ink`, grey or any colour outside the red/blue pair.
- Don't place doodles over text, cards or the share card, or raise their opacity.
- Don't mask or crop a dot grid into a hard-edged box on open paper. It either fills a shape (the blob, the canvas) or fades out (the hero).
