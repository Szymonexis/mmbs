# Icons

The site has no icon files of its own. Every icon is a **Lucide** component from `@lucide/svelte` (`^1.91.0` in `package.json`, 1.91.0 installed, ISC licence), imported by name, e.g. `import { ExternalLink } from '@lucide/svelte'`. No other icon set, no icon font, no emoji. Brand, social and technology marks are images; see `Logos` and the files in `static/links/` and `static/technologies-logos/`.

## Drawing rules

- Lucide's defaults, never overridden by props: 24×24 viewBox, `fill="none"`, `stroke="currentColor"`, 2px stroke, round caps and joins (`node_modules/@lucide/svelte/dist/utils/defaultAttributes.js`). No component passes `size`, `color` or `strokeWidth`.
- The one stroke change is the contact form's speech-bubble doodle at 1.8 (`src/lib/ContactForm/ContactForm.svelte:223-227`). Don't add others, and never use `absoluteStrokeWidth`: the stroke is meant to scale with the icon.
- Size and colour icons in the parent's CSS (`:global(svg)` in a scoped style), never with props. The icon takes `color` from `currentColor`, so set the colour on the icon or inherit it from the link or button.
- Give an icon that sits next to text `aria-hidden="true"`. An icon is never the only label of a control: the control carries text or an `aria-label`.

## Sizes

| Size    | Where                                                                                                                                                                                                               | Source                                                                                                                                                                                                           |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 14px    | The "tap to see the details" hint on service cards (`ExternalLink`, in `color-hint`)                                                                                                                                | `src/routes/services/+page.svelte:311-323`                                                                                                                                                                       |
| 16px    | The locale switcher's chevron, which turns 180° while the menu is open (0.2s)                                                                                                                                       | `src/lib/Header/LocaleSwitcher.svelte:105-113`                                                                                                                                                                   |
| 17px    | Icons in text links: the FAQ side panel's link, a portfolio entry's project links and "See the project online"                                                                                                      | `src/lib/FAQ/FAQ.svelte:295-299`; `src/routes/portfolio/PortfolioEntry.svelte:374-379`                                                                                                                           |
| 18px    | **The default.** Inside `.button-outline` and `.button-primary`, arrow links, the locale switcher's `Languages`, the form's submit and success icons, a portfolio entry's open/close arrows, services process steps | `src/app.css:140-144`, `:163-166`; `LocaleSwitcher.svelte:99-103`; `ContactForm.svelte:347-352`, `:396-399`; `src/routes/+page.svelte:266-270`; `PortfolioEntry.svelte:309-313`; `services/+page.svelte:534-541` |
| 19px    | Pagination arrows                                                                                                                                                                                                   | `src/routes/portfolio/PortfolioPagination.svelte:137-140`                                                                                                                                                        |
| 20px    | The FAQ toggle (in a 34px round button), the hero badge's arrow                                                                                                                                                     | `FAQ.svelte:350-366`; `src/routes/HeroMotion.svelte:354-360`                                                                                                                                                     |
| 22px    | FAQ "why us" points, a portfolio entry's website button (in a 48px round button)                                                                                                                                    | `FAQ.svelte:200-205`; `PortfolioEntry.svelte:214-241`                                                                                                                                                            |
| 28-42px | Decoration only: the form's speech bubble (28px), the portfolio showcase pointer (38px), the services hero pointer (42px), background doodles (29-30px)                                                             | `ContactForm.svelte:215-227`; `PortfolioShowcase.svelte:164-174`; `services/+page.svelte:232-241`; `assets/Motifs`                                                                                               |

## Colour

- Inside a blue link or a `.button-outline`, colour the icon `color-mmbs-red`. The blue text and the red arrow are one of the site's signatures: "Zobacz realizacje" / "See our work" with `ArrowDown` in the home hero, "Zobacz case studies" with `ArrowDown` in the portfolio hero's outline button.
- Inside `.button-primary` the icon inherits `color-white`. It stays white when the button turns red on hover.
- Round icon buttons are red ink in a blue 2px ring: the FAQ toggle (`color-red-08` fill and a 4° tilt when open) and the portfolio website button (turns `color-mmbs-red` with a white icon on hover, `rotate(-12deg) scale(1.06)`).
- Pagination arrows are blue and turn red with their button on hover. Services process-step arrows are `color-blue-35`, and the service-card hint is `color-hint`.
- Decorative pointers (`MousePointer2`, the services hero's `ExternalLink`) are red, walk on `cursorMove`, and the showcase pointer has a hard `drop-shadow(3px 3px 0 rgb(17 35 175 / 0.17))`.

## The set in use

Grepped from every `@lucide/svelte` import in `src/` at `feat/new-design@1b1f211`.

| Icon                          | Meaning on the site                                                               | Used in                                                                                                                    |
| ----------------------------- | --------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `ExternalLink`                | "go there": calls to action and links that leave the section or the site          | `CtaPanel.svelte:15`, `FAQ.svelte:53`, `services/+page.svelte:42, 56`, `PortfolioEntry.svelte:119`, `HeroMotion.svelte:52` |
| `ArrowDown`                   | scroll down to a section; open a portfolio entry's description ("Poznaj projekt") | `src/routes/+page.svelte:61`, `portfolio/+page.svelte:84`, `PortfolioEntry.svelte:93`                                      |
| `ArrowUp`                     | collapse a portfolio entry's description ("Zwiń opis")                            | `PortfolioEntry.svelte:91`                                                                                                 |
| `ArrowLeft`                   | back to the home page (404)                                                       | `src/lib/NotFound/NotFound.svelte:16`                                                                                      |
| `ArrowDownRight`              | next step of the services process                                                 | `services/+page.svelte:99`                                                                                                 |
| `ChevronDown`                 | opens a menu (locale) or an FAQ answer                                            | `LocaleSwitcher.svelte:58`, `FAQ.svelte:75`                                                                                |
| `Minus`                       | closes an open FAQ answer                                                         | `FAQ.svelte:73`                                                                                                            |
| `ChevronLeft`, `ChevronRight` | previous and next page of the portfolio                                           | `PortfolioPagination.svelte:35, 56`                                                                                        |
| `Languages`                   | the locale switcher                                                               | `LocaleSwitcher.svelte:55`                                                                                                 |
| `GlobeCode`                   | a project's live website                                                          | `PortfolioEntry.svelte:58`                                                                                                 |
| `Link`                        | a project's further links                                                         | `PortfolioEntry.svelte:109`                                                                                                |
| `Send`                        | submit the contact form                                                           | `ContactForm.svelte:181`                                                                                                   |
| `LoaderCircle`                | the form is sending (spins with Tailwind's `animate-spin`)                        | `ContactForm.svelte:179`                                                                                                   |
| `Check`                       | the form was sent; also the "Mindfully" FAQ point                                 | `ContactForm.svelte:164`; `src/lib/FAQ/model.ts:6`                                                                         |
| `MessageCircle`               | the contact form's doodle; also the "Humanly" FAQ point                           | `ContactForm.svelte:144`; `FAQ/model.ts:6`                                                                                 |
| `Palette`                     | the "Creatively" FAQ point                                                        | `FAQ/model.ts:6`                                                                                                           |
| `Braces`                      | the "Good code" FAQ point                                                         | `FAQ/model.ts:6`                                                                                                           |
| `MousePointer2`               | the drawn pointer in the portfolio hero showcase                                  | `PortfolioShowcase.svelte:29`                                                                                              |
| `CodeXml`, `Brackets`, `X`    | background doodles only, at opacity 0.1 (files in `assets/Motifs`)                | `src/lib/BackgroundDoodles/BackgroundDoodles.svelte:2, 6-8`                                                                |

The FAQ points take their icons in dictionary order from `WHY_POINT_ICONS` (`src/lib/FAQ/model.ts:6`): Palette, MessageCircle, Braces, Check for "Kreatywnie / Creatively", "Po ludzku / Humanly", "Dobry kod / Good code", "Z uważnością / Mindfully".

## Adding an icon

Pick it from Lucide (lucide.dev) and import it from `@lucide/svelte`. Use it at 18px unless it sits in one of the contexts above, red inside blue links, with `aria-hidden="true"` next to its text. Reuse a meaning from the table before you add a new icon: `ExternalLink` already means "go there" across the site, even for links inside it.
