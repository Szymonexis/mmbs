# PortfolioEntry

A project card on the portfolio page: the project's image in a blue frame with an index chip and a website button, beside its dates, labels, name, summary, tags and an expandable description.

## When to use

One per project in the portfolio list (`portfolioListBase`, most recent first, four per page). Every second entry is `.reverse`: the image moves to the right and the red corner bracket to the top-left.

## Anatomy

- `article.portfolio-entry`: a grid of `1.08fr 0.92fr` (`.reverse`: `0.92fr 1.08fr`), 48px gap, `space-card` padding, 2px `color-mmbs-blue` border, uneven corners `9px 14px 8px 12px`, `color-card` fill, `shadow-card-red`; `::before` draws a 58px corner bracket in 4px `color-mmbs-red`, 5px outside the top-right corner (top-left when reversed). One column at 900px and below; 26px gap and 16px padding at 600px and below.
- `.portfolio-entry-media`: the image frame, at least 360px tall (260px at 600px and below), 2px `color-mmbs-blue` border, `radius-xl`, `color-media-frame` behind (covered by the image).
- `.portfolio-entry-image`: the image, `object-fit: cover` on `color-media-placeholder`, scaling to 1.025 when the entry is hovered (0.5s).
- `.portfolio-entry-index`: the padded number chip, top-left inset `space-list`, Unbounded 11px `color-mmbs-red` on `color-card`, 2px red border, `radius-xs`.
- `.portfolio-entry-website`: a 48px round link to the live site, bottom-right inset `space-list`, 2px blue border, `color-card`, a 22px `GlobeCode` in `color-mmbs-red`; hover fills it red with a white icon and turns it −12°.
- `.portfolio-entry-meta`: years and labels, Rethink Sans 700 11px, 0.7px tracking, uppercase, red, split by 5px red dots ("2026 – obecnie • Projekt dla klienta").
- The name as an `h2`: Unbounded 400, `clamp(30px, 3.1vw, 45px)`, line-height 1.1 (`card-title` style).
- `.portfolio-entry-summary` (17px / 1.55, `body-lg`), `.portfolio-entry-tags` (pills: 1.75px blue border, `radius-pill`, 13px, `tag` style), `.portfolio-entry-toggle` ("Poznaj projekt" / "Zwiń opis", 2px blue border, `radius-sm`, an 18px red arrow).
- `.portfolio-entry-details`: the description, opened by animating `grid-template-rows` 0fr → 1fr (0.35s) and `inert` while closed; it ends with optional "Powiązane zasoby" links and the "Zobacz projekt online" link underlined in 2px red.

## How the image is framed

The frame keeps its width from the grid and is 360px high (260px at 600px and below), whatever the copy beside it or the picture's own ratio; the image is pinned to it and covers it. Measured on the running site: at 1280px the image area is 603×360 (1.67:1), so a 1200×630 Open Graph image loses about 6% of its width on each side; at 390px it is 314×260 (1.21:1) and loses about 18% on each side. Keep the point of a project image in its central 63% (`open-graph.md`, crop safe zone).

## Tokens

`color-mmbs-blue`, `color-mmbs-red`, `color-card`, `color-white`, `color-media-frame`, `color-media-placeholder`, `space-card`, `space-list`, `radius-xs`, `radius-sm`, `radius-xl`, `radius-pill`, `radius-round`, `shadow-card-red`; type styles `card-title`, `body-lg`, `tag`.

## What you supply

The item from `model.ts` (url, dates, labels, optional `ogImageReplacement`, optional `imagePosition` for a picture whose subject sits off-centre, and media links), its texts from `$t.portfolio.projects[key]` (title, short description, tags, description paragraphs), its position (index for the chip and the `.reverse` alternation) and the open state with its toggle. The `article` carries `id={key}` so `/portfolio#<key>` deep links work.

## Do / Don't

- Do give every project either a site with an `og:image` or an `ogImageReplacement`; otherwise the frame falls back to the project poster (`open-graph.md`, Fallback).
- Do alternate `.reverse` on every second entry.
- Don't remove the website button's `aria-label` ("Otwórz stronę projektu Oddam butelki"); its icon is the only content.

## Source

Hand-written from `src/routes/portfolio/PortfolioEntry.svelte` (class names prefixed: `.entry` → `.portfolio-entry`, `.media` → `.portfolio-entry-media`, `.index` → `.portfolio-entry-index`, and so on) and `ProjectImage.svelte`. The preview draws a placeholder where the site loads the project's image.
