MMBS Studio is a four-person software studio from Łódź that "designs, codes and launches apps, online stores and websites - from the first sketch to a working product" (mmbs.pl). The site is a hand-made sheet of paper: blue ink, red pencil corrections, cards cut out and pinned slightly askew. Build every surface from `tokens.json`; where this book quotes a value, the token is the source.

## Content fundamentals

- **Two languages, Polish first.** Every string exists in Polish (`pl-PL`) and English (`en-US`); write both. The prerendered HTML and the Open Graph cards use English, because URLs carry no locale.
- **"We" talking to "you".** The studio speaks as a team to one client, plainly and warmly, with no jargon ("Konkretnie i bez technicznego żargonu"). Polish addresses the reader as _Ty_ and capitalises it: "specjalnie dla Ciebie", "Twój projekt może być następny". Light humour is fine: "Ups... Wygląda na to, że zbłądziłeś bardzo, bardzo daleko".
- **Two-line headlines.** A plain statement, then a red emphasis line that ends in a full stop: "Pomysł to początek. / My dowozimy resztę." ("The idea is just the start. / We deliver the rest."), "Wszystko jasne? / Za chwilę będzie.", "Nie robimy tylko stron. / Budujemy rzeczy, które działają."
- **Sentence case** for titles, buttons and labels: "Umów bezpłatną konsultację", "Book a free consultation", "Porozmawiajmy" / "Let's talk". Lead with a verb on actions.
- **Kickers in uppercase, by CSS only.** Write them in sentence or lower case in the dictionary ("projektujemy · kodujemy · wdrażamy", "design · code · launch") and let `eyebrow` / `kicker` uppercase them. Literal capitals are kept for short tags: "WEB", "APP", "BRAND", "UX / UI", "CODE", "LAUNCH", role marks "DEV / OPS".
- **Separators.** A middle dot between verbs (`·`), a spaced slash between paired terms ("SEO / SEM", "SaaS / AI", "MMBS / OFERTA"), a spaced hyphen as a dash in prose ("Napisz tutaj, na Facebooku lub zadzwoń - jak Ci wygodnie."), an en dash for ranges ("2026 – obecnie", "01–04").
- **Numbers padded to two digits** wherever they count or index: FAQ numbers `01`, portfolio indexes, service numbers, the pagination summary `01–04` of `09`, the hero proof row `09`, the counter "FAQ / 08". Ordered steps stay unpadded (`1`, `2`, `3`).
- **Bold sparingly** for the one fact in an answer: `we’ll prepare a <b>free, tailored quote.</b>` renders the bold part in `color-mmbs-blue` at 600.
- No emoji. Exclamation marks are rare and earned: "Dziękujemy!" after a send, "Tak!" answering a yes-or-no question.

## Visual foundations

### Colour

- Set pages on `color-paper` and cards on `color-card`. The two are almost the same: separate a card from the page with a `color-mmbs-blue` outline and an offset shadow, never with a grey fill or a grey line.
- Use `color-mmbs-blue` for headings, outlines, links and UI text, and `color-ink` for running text.
- Use `color-mmbs-red` only as the correcting pencil: kickers, the emphasis line, numbers, icons inside blue links, scribbles, shadows and the focus ring. A red fill marks a state: a hovered blue button, the hovered website button, the current pagination page.
- Use `color-mmbs-blue` as a ground only for primary actions (`.button-primary`, the header contact link, the form's submit button), the selected locale option, the back of a flipped service card and the footer. On it, set text in `color-white`, quiet text in `color-white-65`, and a red accent as `color-red-on-blue`.
- Tint states with `color-red-08` (open, hovered) and `color-blue-08` (fills inside drawings); draw softer lines with `color-blue-75` (form underlines) and `color-blue-35` (dashed orbits).
- New secondary text is `color-muted`. The four greys `color-caption`, `color-hint`, `color-note`, `color-placeholder` are one-offs bound to their components.

### Lines and shapes

- Outline everything in blue: 2px on cards, controls, chips and buttons; 3px on focal objects (hero illustration cards, `CtaPanel`, the contact form, service cards, the FAQ core badge); 1.75px on tags, 1.5px on the red member-position stamp. Red outlines mark the active or the special: an open FAQ item, a hovered process step, round badges, the 4px corner bracket on portfolio entries.
- Keep control corners small (`radius-sm`, `radius-md`, `radius-lg`). Give cards and panels uneven, hand-cut corners, a different radius per corner: `9px 14px 8px 12px` (team cards, portfolio entries), `9px 13px 8px 11px` (contact form), `7px 11px 7px 10px` (FAQ items). Draw blobs with eight-value radii such as `46% 54% 41% 59% / 56% 39% 61% 44%`.
- Tilt things a little. Illustration cards ±2–5°, labels ±3–7°, round badges up to 8°, member photos ±1°, the 404 numeral −4°; the contact form sits at 0.25° and an open FAQ item at −0.25°. Alternate the sign between neighbours.

### Shadows

- Shadows are offset and hard (no blur), like a second print pass. Put solid `color-mmbs-red` behind primary objects: `shadow-button`, `shadow-control`, `shadow-panel`, `shadow-form`. Put solid `color-mmbs-blue` behind red-ringed badges: `shadow-badge`. Content cards get tinted shadows: `shadow-card-red`, `shadow-card-blue`, `shadow-tile`.
- On hover a button **sinks** into its shadow (translate 3px 3px onto `shadow-button-hover`); a card **lifts** (translateY −3/−4px onto `shadow-card-hover`); an item that opens turns its border red and takes `shadow-active`.
- Only the sticky header has a soft shadow: `shadow-header` over `color-paper-96` with an 8px backdrop blur.

### Hand-drawn motifs

- **Scribble underline.** `.section-title` and the 404 numeral sit on the `--scribble-underline` image (two red strokes, 420×13, the second at 65% opacity); the emphasis line of the services h1 swaps its arc for a single-stroke 500×11 variant. Copy these SVGs; never redraw them.
- **Arc underline.** The emphasis line of a `.display-title` gets a 10px-high box with a 3px red top border and `radius-round`: a pencil arc. The same arc tops team cards and the contact form, and slides in under hovered or current nav links (with a thinner `color-red-65` stroke).
- **Dots.** Radial-gradient dot grids in translucent blue: the home hero (1.2px dots, 16px grid, `color-blue-20`, masked to an ellipse and drifting) and the services blob (13px grid); a single 1px dot marks a corner of the contact form and of each team card; share cards repeat the hero grid at 2× (2.4px dots every 32px, `color-blue-20`; see `open-graph.md`).
- **Illustrations are drawn, not pictured.** Hero art is built from blob outlines, dashed orbits with a small ringed "planet", window cards (27px bar, three 6px dots, the first red), wireframe blocks, bar charts, a red cursor, round badges and sticky-note labels in `tag-label` with `shadow-label`.
- **Background doodles.** A fixed layer behind every page: Lucide `CodeXml`, `Brackets` and `X`, a red dot patch, a wave and a loop, all at opacity 0.1, floating over 12s. The icons are hidden at `breakpoint-sm`.

### Imagery

Photos and project images sit in blue-outlined frames. Team photos tilt ±1° at saturate(0.9) and straighten to saturate(1.1) on hover. Service illustrations are WebP drawings blended with `mix-blend-mode: multiply` so they take the card's colour. Project images are covered in `Open Graph and project images` below.

### Building blocks

`src/app.css` defines the shared classes; reuse them rather than restyling:

- `.section`: the page-width container (`container-width`, `space-gutter`).
- `.eyebrow`: the red uppercase kicker above an h1 (`eyebrow`).
- `.display-title`: the page h1 (`display`, with an `em` in `display-emphasis`). One h1 per page.
- `.section-title`: the scribbled h2 (`section-title`).
- `.button-outline`: blue 2px outline, `radius-md`, `shadow-button`, a red 18px icon. The secondary call to action, and the hero's main one.
- `.button-primary`: `color-mmbs-blue` fill, `color-white` label, `radius-md`, red on hover. The closing call to action ("Porozmawiajmy" in `CtaPanel`).

## Typography

- Two families, both from Google Fonts: **Unbounded** (`unbounded`, 400–500) for display and **Rethink Sans** (`rethink`, 400–700) for text.
- Set display and section titles, names, big numbers and the tiny sticky-note tags in Unbounded at 400 (`display`, `section-title`, `card-title`, `cta-title`, `numeral`, `stat`, `tag-label`). Never bold it; 500 is reserved for `display-numeral` on the 404 page.
- Set everything else in Rethink Sans: `body` for running text, `lead` under a hero title, `button` (600) for actions, `field-label` (500) for labels, `eyebrow` and `kicker` (600–700, tracked 1.4px, uppercase, red) for kickers.
- The signature contrast: the second line of a display title switches from Unbounded 400 blue to Rethink Sans 600 red (`display-emphasis`) with the arc underneath. Do not set an emphasis line in Unbounded.
- Display sizes are fluid. `display` is clamp(39px, 4vw, 60px), `section-title` clamp(30px, 3vw, 42px), `cta-title` clamp(25px, 2.7vw, 39px), `card-title` clamp(30px, 3.1vw, 45px); the tokens hold the maximum. At `breakpoint-sm` page h1s drop to fixed 35–38px.
- Keep lead paragraphs at 570–610px and body line height at 1.5 (1.55 for long answers and descriptions).

## Layout

- Wrap every page section in `.section`: `min(container-width, 100% − 2 × space-gutter)`, centred; at `breakpoint-sm` the gutter becomes `space-gutter-mobile`.
- The header is sticky at `header-height` (96px; 84px at `breakpoint-md`), logo left (96px wide, 82px at `breakpoint-md`), nav right, the last item a filled blue "Napisz do nas" link (`radius-lg`). At `breakpoint-md` the nav becomes a full-screen `color-paper` menu behind a 44×44 burger. Hash targets scroll to `header-height` + 16px.
- Two breakpoints only, written literally: `breakpoint-md` (900px) stacks two-column layouts and drops a grid column; `breakpoint-sm` (600px) goes single-column. (The portfolio rotator alone also reserves height below 1150px.)
- Heroes are two columns, copy and illustration (0.92fr/1.08fr on home, 1.1fr/0.9fr on services), padded `space-hero-x` and split by `space-hero-gap`; they stack at `breakpoint-md`.
- Alternate rows left and right: team cards and portfolio entries flip their media to the other side on every second row (`.reverse`).
- Grids step down 3 → 2 → 1 (services cards, process steps); the home project grid is 2.35fr 1fr 1fr with the first tile spanning two rows.
- Close long sections with `space-section-end`; the page ends with a `CtaPanel` (`space-panel-x`, `radius-2xl`, `shadow-panel`) and then the footer: the technologies marquee on `color-paper` above a `color-mmbs-blue` bar with white 12px text, the logo and social icons turned white.

## Iconography

- Icons are **Lucide**, imported from `@lucide/svelte` (24px grid, round caps and joins, the default 2px stroke; the contact form's speech bubble uses 1.8). No other icon set, no emoji.
- Size icons in CSS: 14px (service hint), 16–17px (the locale chevron, link icons), 18px (in buttons and arrow links), 19px (pagination); 20–22px in the round FAQ toggle and portfolio website button and on why-points; larger only as decoration (28px form doodle, 38–42px floating pointers).
- Colour an icon `color-mmbs-red` inside a blue link or outline button, and let it inherit `color-white` inside `.button-primary`. Decorative icons get `aria-hidden="true"`.
- The set in use: `ArrowDown`, `ArrowUp`, `ArrowLeft`, `ArrowDownRight` (direction), `ExternalLink` (calls to action and links that leave the page), `GlobeCode` (a project's website), `Link`, `ChevronDown`/`Left`/`Right`, `Minus`, `Check`, `Send`, `LoaderCircle` (spinning while sending), `MessageCircle`, `Palette`, `Braces`, `Brackets`, `CodeXml`, `X`, `Languages`, `MousePointer2`.
- Brand marks are files in the assets: the blue MMBS Studio wordmark (single ink, `color-mmbs-blue`; the footer turns it white with `filter: brightness(0) invert(1)`) and the favicon (blue mark on `color-paper`). Never redraw or recolour them in code. Social and technology logos are images too; the footer whitens the social ones the same way. Locale flags are 24×16 with a 2px radius.

## Motion

Everything moves a little, slowly and forever, as if drawn on a page that breathes. The shared keyframes live in `src/app.css`:

| Keyframes     | What it does                                       | Where, duration                                                                                                         |
| ------------- | -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `heroReveal`  | fades in and rises 18px                            | hero copy, staggered: kicker 0.7s, then title, lead, actions, proof at 0.75s with 0.08s steps; the 404 copy and numeral |
| `wordSwap`    | wipes a word up from a 70% clip through a 5px blur | the rotating hero word (0.58s, every 2.4s), the portfolio rotator (0.55s, every 2.1s)                                   |
| `orbitSpin`   | turns a dashed orbit                               | linear, infinite: 18s and 13s reversed (home), 16s and 11s reversed (services), 19s (portfolio)                         |
| `blobBreathe` | rocks a blob −3° → 1° and scales it 1.025          | hero blobs and the FAQ red ring, 7s ease-in-out                                                                         |
| `floatChart`  | floats 9px up with a 3° tilt                       | the hero chart, sticky-note labels, FAQ why-points, 4.5–4.8s with staggered delays                                      |
| `cursorMove`  | walks the drawn cursor around                      | hero art on home, services and portfolio, 4.5–5s                                                                        |
| `badgeRock`   | rocks a round badge 8° → −5° and lifts it 5px      | round badges, 5–6s                                                                                                      |

Components add their own, among them line and scribble drawing (`drawLine` 3.5s, `drawScribble` 4.5s), floating cards (5.5–7s), the hero dot drift (12s), the background doodles (12s) and the technologies marquee (39s, paused on hover and focus).

- Transitions are short: 0.18–0.25s ease for hover states, 0.35s for the accordion and portfolio descriptions (`grid-template-rows` 0fr → 1fr), 0.3s for the home tile image zoom, 0.45–0.5s for team photos and portfolio images. Pops that should overshoot (the nav scribble, process icons, role pictograms) use `cubic-bezier(0.2, 0.75, 0.25, 1.15)`.
- Under `prefers-reduced-motion: reduce` everything stops: a global rule sets every animation and transition to `none` and scroll to instant, rotating words stay on their first word, and the technologies marquee becomes a static wrapped grid. Anything new must survive that switch.

## Accessibility

| Text                              | Ground                       | Ratio                 |
| --------------------------------- | ---------------------------- | --------------------- |
| `color-ink`                       | `color-paper` / `color-card` | 18.46 / 18.20         |
| `color-mmbs-blue`                 | `color-paper` / `color-card` | 10.90 / 10.75         |
| `color-mmbs-red`                  | `color-paper` / `color-card` | 5.45 / 5.37           |
| `color-white`                     | `color-mmbs-blue`            | 11.15                 |
| `color-white`                     | `color-mmbs-red` (hover)     | 5.57                  |
| `color-white`                     | `color-blue-hover`           | 12.86                 |
| `color-red-on-blue`               | `color-mmbs-blue`            | 4.68                  |
| `color-white-65`                  | `color-mmbs-blue`            | 5.43                  |
| `color-muted`                     | `color-paper`                | 7.02                  |
| `color-caption`, `color-hint`     | `color-card`                 | 5.38, 4.95            |
| `color-note`, `color-placeholder` | `color-paper`                | 5.17, 4.72            |
| `color-mmbs-red`                  | `color-mmbs-blue`            | 2.00: never as text   |
| `color-blue-35`                   | `color-card`                 | 2.05: decoration only |
| `color-line`                      | `color-paper`                | 1.49: decoration only |

- Keep every text pair in the table at 4.5:1 or above; red text is allowed down to 11px because it holds 5.4:1. Never set `color-mmbs-red` text or icons on `color-mmbs-blue` (use `color-red-on-blue`); the one red mark on blue is decorative, the 3px bar on a service card's back face.
- Focus is a 3px solid `color-mmbs-red` outline with a 3px offset (5.45:1 on paper). In the footer it turns `color-white` (11.15:1 on blue). Inside tight containers it is inset (−7px on FAQ questions, −4px on locale options); a full-card toggle draws it around the whole card. One gap in the source: a focused, current locale option draws the red ring on its blue fill (2.00:1).
- One `h1` per page, the `.display-title`. Illustrations, doodles, decorative numbers and duplicate marquee items are `aria-hidden`; closed accordion answers and portfolio descriptions are `inert`.
- Targets: the burger is 44×44, pagination buttons 42×42, the portfolio website button 48×48.
- Respect `prefers-reduced-motion` (see Motion) and keep hover-only details reachable: service cards flip on hover, focus or press, and show the tap hint only on touch screens.

## Open Graph and project images

The social cards (`/og/<page>.png`, 1200×630) and the portfolio's project images (each project's own `og:image`, or a screenshot that replaces it) have their own rules: see `open-graph.md`. Their tokens are `radius-og-card`, `shadow-og-card`, `color-tile-placeholder`, `color-media-frame` and `color-media-placeholder`.

> **Not synced.** Tokens are taken from the code at `feat/new-design@1b1f211`; the component previews and the frame sizes in `open-graph.md` were also measured on the running site, and the design prototype was read for its CSS variables and for the project-image fallback in `open-graph.md`. Not tokenised: one-off tints (blue at 0.07, 0.09, 0.13, 0.17 and 0.4; red at 0.1, 0.12 and 0.14 as fills, 0.6 and 0.85; paper at 0.76; black at 0.12), the uneven four-value and blob radii (the format holds one length per radius), border widths, motion (no motion family; see Motion), the monospace face of the hero code card, and the `/cgol` easter egg. Fluid sizes are recorded at their clamp() maximum. The font files vendored for the Open Graph renderer (`src/lib/server/og/assets/unbounded-400.ttf`, `rethink-sans-600.ttf`) were not copied: both families are Google-hosted. Components were not built: there is no `components/bundle.js`. Each component is a static HTML rendition styled by `components/bundle.css`, hand-written from its Svelte source (named in its README), with placeholders where the site loads project and service images.
