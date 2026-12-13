# Open Graph images

The Figma file ("MMBs odświeżenie") has no frame for social share images, so this section defines them from the system itself. Every value below comes from a token, a type style or a motif of this design system, quoted with its source line. Two kinds of image are covered:

1. **Share cards**: the site's own `og:image`, one per page (`/og/home.png`, `/og/services.png`, `/og/portfolio.png`, `/og/faq.png`), rendered at build time by `src/lib/server/og/og-image-element.ts` and `render-og-image.ts` (satori + resvg) and prerendered by `src/routes/og/[page].png/+server.ts`.
2. **Looked-up project images**: the `og:image` of each portfolio project's own website, scraped by `src/routes/portfolio/og-image.server.ts`, or a screenshot that replaces it, drawn by `ProjectImage.svelte` in the home "Nasze realizacje" tiles, the portfolio entries and the portfolio hero showcase.

The live rendition of the share card is the `OgImage` component (group "Brand").

## Share cards

### The rule behind every size

A share card is mostly seen in a feed at about half its size, 600×315. So the card is **laid out as a 600×315 CSS-pixel page using the system's values at 600px and below (`breakpoint-sm`), and exported at 2×** as 1200×630. Every length on the canvas is therefore exactly twice a token or a phone-layout value. In a feed it reads as the site's phone layout; at full size it reads like the desktop. Do not mix scales: one value at 1× next to others at 2× is what makes a card look off-brand.

### Canvas and safe area

| Element           | Canvas (1200×630)                    | Source (×2)                                                                                 |
| ----------------- | ------------------------------------ | ------------------------------------------------------------------------------------------- |
| Canvas            | 1200×630 px, PNG                     | the `og:image:width`/`height` the pages declare (`src/lib/PageMeta/PageMeta.svelte:40-41`)  |
| Outer gutter      | 36px on every side                   | `space-gutter-mobile` 18px (`src/app.css:170`)                                              |
| Card box          | x 36–1164, y 36–594                  | the canvas minus the gutter                                                                 |
| Card shadow reach | to x 1180, y 612                     | the shadow below; 20px / 18px of paper stay clear of the edge                               |
| Card padding      | 58px top and bottom, 50px left/right | `CtaPanel` at 600px and below: `padding: 29px 25px` (`src/lib/CtaPanel/CtaPanel.svelte:57`) |
| **Safe area**     | **x 92–1108, y 100–530 (1016×430)**  | gutter + 6px border + padding                                                               |

Nothing but the dot grid, the card's own border and shadow, and the arc under the emphasis (which hangs 20px into the card's bottom padding) sits outside the safe area.

### Background

- `color-paper` (#fcfdf7, `src/app.css:8`) with the home hero's dot grid at 2×: dots of radius 2.4px every 32px in `color-blue-20` (`rgb(17 35 175 / 0.2)`), from `radial-gradient(rgb(17 35 175 / 0.2) 1.2px, transparent 1.2px)` on a 16px grid (`src/routes/+page.svelte:195-196`). The grid is not masked: the card covers its middle.
- satori cannot draw `radial-gradient` patterns or `url()` backgrounds, so the grid is an absolutely positioned `<img>` whose source is an SVG data URI with a 32×32 `<pattern>` and one circle at `cx=16 cy=16 r=2.4`, `fill-opacity=".2"`: the file `assets/Motifs/dot-grid-og.svg`.
- **No doodles over the card.** The background doodles are a layer _behind_ content at opacity 0.1 (`src/lib/BackgroundDoodles/BackgroundDoodles.svelte:32`); never draw one on top of the card or its text, and never at full opacity.

### Card

The card is the site's closing panel, `CtaPanel`, at 2×:

- Border: 6px solid `color-mmbs-blue` (2× the 3px of `CtaPanel.svelte:27`, the focal outline).
- Radius: 16px (2× `radius-2xl` 8px, `CtaPanel.svelte:28`). Token `radius-og-card` (16px).
- Shadow: `16px 18px 0 #c7263b` (2× `shadow-panel` `8px 9px 0 #c7263b`, `CtaPanel.svelte:29`). Token `shadow-og-card` (`16px 18px 0 #c7263b`). Hard offset, no blur, as every shadow in the system.
- Fill: `color-paper`.
- Layout: a column with `justify-content: space-between`: the head row (logo, domain) at the top of the safe area, the copy block at the bottom.

### Logo and domain

- Logo: the blue MMBS Studio wordmark file (`src/lib/server/og/assets/mmbs-logo.png`), 164px wide and 85px high (2× the header logo at `breakpoint-md`, 82px, `src/lib/Header/Header.svelte:195`; height from the file's 720×373 ratio), at the top-left corner of the safe area. Never redraw or recolour it.
- Domain (optional): `www.mmbs.pl` from `SITE_ORIGIN` (`src/shared/seo.ts`), right-aligned on the logo's centre line, 24px Rethink Sans 600 in `color-mmbs-blue` (2× the 12px of the `eyebrow` size and weight).

### Kicker

The `eyebrow` style at 2× (`.eyebrow`, `src/app.css:61-71`):

- Rethink Sans 600, 24px, letter-spacing 2.8px, line-height 1.5, uppercase, `color-mmbs-red`.
- 34px between the kicker and the title (2× `space-eyebrow` 17px).
- Copy is written in sentence case ("Design · code · launch") and uppercased by the style; verbs are separated by a middle dot, as everywhere in the system.

### Title and emphasis

The `display` and `display-emphasis` styles at 2× (`.display-title`, `src/app.css:73-87`):

- Size: **70px** for both lines (2× the 35px the home hero fixes at 600px and below, `src/routes/+page.svelte:756`; the smallest of the pages' phone sizes, 35-38px, so the longest copy still fits).
- Statement: Unbounded 400, line-height 1.18, `color-mmbs-blue`, at most two lines, balanced (`textWrap: 'balance'`).
- Emphasis: Rethink Sans 600, the **same size** as the statement, line-height 1.18, `color-mmbs-red`, one line, ending in a full stop. The emphasis is never larger or smaller than the statement (`.display-title em` sets no size of its own, `src/app.css:81-87`).
- Underline: the **arc**, not the scribble. The arc is `.display-title em::after` (`src/app.css:89-98`): a box 10px high whose 3px `color-mmbs-red` top border is rounded by `radius-round`, 8px below the emphasis. It is the shared default for the title's emphasis, used by the portfolio and FAQ heroes and by every display title in the design prototype; the services hero's single-stroke scribble is a page-scoped override (`src/routes/services/+page.svelte:115-121`), and the double-stroke scribble belongs to `.section-title` h2s (`src/app.css:110-118`) and the 404 numeral. The share card stands in for a page's `h1`, so it takes the `h1`'s underline. At 2×: a crescent 20px high, 6px thick at its centre, spanning the emphasis's width. Its box ends 16px below the emphasis's content box, so the crescent's top sits about 4px above that box, at the bottom of the line box. In satori, draw it as an `<img>` of this SVG with `position: absolute; left: 0; right: 0; bottom: -20px; height: 20px` inside the emphasis line (the line box at line-height 1.18 ends about 4px above the content box):

```svg
<svg viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M0 10A50 10 0 0 1 100 10A50 4 0 0 0 0 10Z" fill="#c7263b"/></svg>
```

### Fit

The safe area is 1016×430. The head row takes 85px; the copy block at most 36 (kicker) + 34 + 2 × 82.6 (statement) + 82.6 (emphasis) ≈ 318px, the arc hanging below it into the padding, so a card holds **one kicker line, at most two statement lines and one emphasis line**. Copy that needs more is too long: shorten it, never shrink the type. At 70px the current statements measure 728-1226px on one line (portfolio and services wrap to two balanced lines) and the emphasis lines 614-823px.

### Colours and contrast

Three inks only: `color-mmbs-blue`, `color-mmbs-red`, `color-paper`. Blue on paper is 10.90:1 and red on paper 5.45:1, so red is used only at 24px and up and at weight 600 (the kicker, the emphasis, the arc).

### Legibility at 600×315

Nothing on the canvas is smaller than **24px** (12px when the card is shown at 600×315, the size of the `eyebrow` style). The statement and emphasis are 35px at that size, the site's own phone `h1`. Lines thinner than 6px (3px at half size) are not used: the border and the arc are 6px.

### Copy

- English only, from `meta.<page>.og` in `src/i18n/translations/en-US.ts` (`kicker`, `title`, `emphasis`): URLs carry no locale, so one card serves both languages (README, Content fundamentals).
- The kicker names the page's topic; the statement and the emphasis paraphrase the page's own `h1` (the home card stands in for the rotating word with a full emphasis line).
- No other text: no prices, dates, calls to action or URLs beyond the domain.

### File and meta tags

- PNG, 1200×630, prerendered at build time (`src/routes/og/[page].png/+server.ts:9`), about 40-50 KB. Fonts embedded are the system's own: Unbounded 400 and Rethink Sans 600 (`render-og-image.ts:31-34`, vendored only for the renderer). The renderer's copies have their `kern` lookups emptied: satori sizes each word from unkerned advances but draws its glyphs kerned, which left an extra-wide space after pairs such as "We"; unkerned, the drawing matches the measuring.
- One card per page in `PAGES` (`src/shared/seo.ts`); the 404 page uses the home card (`PageMeta.svelte:8`).
- `PageMeta.svelte:29-50` emits `og:image` (absolute URL), `og:image:type` `image/png`, `og:image:width` 1200, `og:image:height` 630, `og:image:alt`, `twitter:card` `summary_large_image`, `twitter:image` and `twitter:image:alt`. The alt is `MMBS Studio: <title> <emphasis>`, the card's own words.

## Looked-up project images

A project's image is its website's own `og:image`, scraped and cached for 48 hours (`og-image.server.ts`), unless the project sets `ogImageReplacement`, a static screenshot (`src/routes/portfolio/model.ts:36`). The system does not restyle the picture; it owns the frame around it, the state before it arrives and what shows when there is none.

### Frames

| Surface                              | Frame                                                                                                                                         | Ratio at 1280 / 390 wide                                         | Resting ground (behind transparent pixels)                                                                                                   |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Home tile (`ProjectTile`)            | 2px `color-mmbs-blue`, `radius-tile` 12px, `aspect-ratio: 1200 / 630` (`src/routes/+page.svelte:313-331`); the featured tile fills its height | small 272×143 (1.91); featured 644×342 (1.88) / 350×184 (1.91)   | `color-tile-placeholder` #e4e4e4                                                                                                             |
| Portfolio entry (`PortfolioEntry`)   | 2px `color-mmbs-blue`, `radius-xl` 7px, 360px high, 260px at 600px and below, the picture pinned to it (`PortfolioEntry.svelte`)              | 603×360 (1.68) / 314×260 (1.21)                                  | `color-media-placeholder` #e6e7df, the image's own ground (`PortfolioEntry.svelte`); the `color-media-frame` #efefea behind it stays covered |
| Portfolio hero showcase (decorative) | 3px `color-mmbs-blue`, `radius-xl`, `color-card`, `shadow-card-blue`, image above a 42px caption (`PortfolioShowcase.svelte:60-75`)           | 318×198, 280×167, 202×104 / 255×150, 224×125, 161×75 (unrotated) | `color-card` #fbfbf7                                                                                                                         |

- Fit: `object-fit: cover`, centred unless the item sets `imagePosition`. Never `contain` (letterboxing) and never a stretched image; the frame never takes the picture's own ratio.
- **Crop safe zone.** The narrowest frame is the portfolio entry on a phone (1.21:1), which keeps only the middle 63% of a 1.91:1 picture (761 of 1200px). The entry also lays its index chip over the top-left corner (13px in, `PortfolioEntry.svelte:201-212`) and the 48px website button over the bottom-right (13px in, 214-241). A project whose subject sits off-centre (a left-aligned headline, a header bar at the top) gets a per-project `object-position` on every surface, set by the item's `imagePosition` in `model.ts`, as the design prototype does for its pictures: today `left center` for the left-aligned headlines of CreativInk, Viviena and Bezstresowo, and `center top` for ATEX Print, whose screenshot opens with a header bar.
- Hover zoom belongs to the frame, not the picture: 1.035 on tiles (`src/routes/+page.svelte:349`), 1.025 on entries (`PortfolioEntry.svelte:197-199`), over 0.3s on tiles and 0.5s on entries (`src/routes/+page.svelte:346`, `PortfolioEntry.svelte:194`), without the transition under reduced motion.
- `alt=""`: the project's name is in the tile's `h3` or the entry's heading, and the showcase is `aria-hidden`.

### Loading

While the lookup is pending, the slot shows its **loading ground** with Tailwind's `animate-pulse` (opacity 1 → 0.5, 2s), `aria-hidden`, no text and no spinner: `color-tile-placeholder` in tiles, `color-media-placeholder` (#e6e7df) in entries and the showcase. The pulse stops under `prefers-reduced-motion: reduce` (`src/app.css:260-270`). The prerendered HTML ships this state for every looked-up image; the picture arrives client-side.

### Fallback: the project poster

When the lookup fails, the site has no `og:image`, or the image fails to load, the slot shows the **project poster** of the design prototype (`App.tsx:608-613`, `index.css:905-908, 1205`), drawn in system colours only:

- Ground: the slot's resting ground (above) with the dot grid of the home hero (`color-blue-20`, 1.2px dots on a 16px grid, `src/routes/+page.svelte:195-196`).
- Copy, only when the slot is at least 260px high (a container query; tiles under that and the showcase show the dotted ground alone), centred in a column with 35px padding, one ink, `color-mmbs-blue` (8.95:1 on `color-media-placeholder`, 8.77:1 on `color-tile-placeholder`, 10.75:1 on `color-card`):
  - "MMBS / NN", the project's padded number, in the `kicker` treatment (weight 700, letter-spacing 1.4px), 25px above the name; only where the slot has a number (portfolio entries).
  - The project's name in Unbounded 400, `clamp(34px, 4vw, 60px)`, line-height 1.05, balanced, breaking a single long word rather than overflowing ("Bezstresowo" is 269px at 34px; a phone entry leaves 244px).
  - Its first tag in a 1px outlined pill: `radius-pill`, 11px, padding 5px 10px, 24px above.
- `aria-hidden`: the name is already in the heading next to it.
- Never an image from a third-party service, never placeholder text such as "No Image Found", never Roboto or grey (#ddd / #999) inks. The prototype's per-project tinted grounds (#e9edff, #d9efea, solid red) are not tokens and are not used.

### Replacement screenshots

Set `ogImageReplacement` when a project's site has no usable `og:image` (none, a logo on transparency, a mostly blank or off-ratio picture). The screenshot:

- shows the site's landing view, without browser chrome, cursor or device frame;
- is 1.91:1 (1200×630, or 2400×1260 at most), so it fits the tiles uncropped;
- is opaque: transparent pixels show a different ground on each surface;
- keeps its subject in the central 63% (the crop safe zone above);
- is WebP, stored as `static/portfolio/<project-folder>/og-image-replacement.webp` and referenced with `asset()` (`model.ts:57, 97`);
- is dropped once the project's site serves a usable `og:image` of its own.

The current replacements predate this rule and are known exceptions until they are re-exported: `hyzo` and `oddam-butelki` are 1920×1080 WebP (1.78:1, about 7% cropped top and bottom in tiles), `ngx-meta-pixel` is a 1920×1080 PNG that is mostly transparent (a small card on the surface's ground), and `zuzanna-lucinska` is a 1906×911 PNG (2.09:1).

## Source

`src/lib/server/og/og-image-element.ts`, `render-og-image.ts`, `src/routes/og/[page].png/+server.ts`, `src/lib/PageMeta/PageMeta.svelte`, `src/shared/seo.ts`, `src/app.css`, `src/lib/CtaPanel/CtaPanel.svelte`, `src/lib/Header/Header.svelte`, `src/routes/+page.svelte`, `src/routes/portfolio/{ProjectImage,PortfolioEntry,PortfolioShowcase}.svelte`, `model.ts`, `og-image.server.ts`, `portfolio.remote.ts`; the design prototype's `App.tsx` and `index.css`. Frame sizes measured on the running site at 1280 and 390px wide. The arc was checked pixel for pixel between an HTML rendition and a satori render (within 1px).
