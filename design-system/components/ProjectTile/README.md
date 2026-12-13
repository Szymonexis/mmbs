# ProjectTile

A white tile in the home page's "Nasze realizacje" grid that frames a project's image (its Open Graph image, or a screenshot that replaces it) above the project's name and links to the project on the portfolio page.

## When to use

Only in the home section, under the `.section-title`: at most five projects (`HOME_PORTFOLIO_LIMIT`), sorted by `priority`, then most recent first. The first is the large featured tile (`.project-main`).

## Anatomy

- `.project-grid`: `2.35fr 1fr 1fr`, 16px gaps, `space-grid` above; the featured tile spans two rows. At 900px and below it is two columns with the featured tile across both; at 600px and below one column.
- `a.project-card`: a flex column, 2px `color-mmbs-blue` border, `radius-tile` (12px), `color-white` fill, `overflow: hidden`.
- `.project-media`: the image frame, `aspect-ratio: 1200 / 630`, the Open Graph ratio. In the featured tile it drops the ratio and fills the height left by the name (at 1280px wide: 644×342, 1.88:1; the small tiles 272×143).
- `.project-image`: the image itself, absolutely filling the frame with `object-fit: cover`, on `color-tile-placeholder` (#e4e4e4); on hover it scales to 1.035 (0.3s).
- The name as an `h3`: Unbounded 15px (23px in the featured tile), `color-mmbs-blue`, padded 13px 16px (`tile-title` style).

## Image states

`ProjectImage.svelte` renders, in order: the project's `ogImageReplacement` (a static WebP screenshot) if it has one; else a pulsing `color-tile-placeholder` block (`animate-pulse`, shown as "ATEX Print" in the preview) while the `getOgImage` remote query scrapes the site's `og:image` (cached for 48 hours); then that image. When the site has none, the lookup fails or the image does not load, it draws the dotted project poster (`open-graph.md`, Fallback); a tile under 260px high shows the dotted ground alone. Never a third-party placeholder picture. Every image is `alt=""`: the name in the `h3` labels the link.

## Tokens

`color-mmbs-blue`, `color-white`, `color-tile-placeholder`, `radius-tile`, `space-grid`; type style `tile-title`.

## What you supply

Per tile: the project's key (the link is `/portfolio#<key>`), its title from `$t.portfolio.projects[key].title`, and an image: a 1200×630 picture (the Open Graph standard) fits the small tiles exactly and the featured one within 1%, so nothing is cropped at desktop widths. A picture whose subject sits off-centre gets the item's `imagePosition` (an `object-position`).

## Do / Don't

- Do supply images at 1200×630 (1.91:1); other ratios are cropped by `cover`, and transparent areas show `color-tile-placeholder`.
- Don't add text, tags or dates to the tile: the portfolio entry carries them.
- Don't use this frame on the portfolio page; that is `PortfolioEntry`.

## Source

Hand-written from `src/routes/+page.svelte` (markup 78-95, styles 301-362 and the 900/600px rules at 730-779) and `src/routes/portfolio/ProjectImage.svelte`; data from `src/routes/portfolio/model.ts`, `portfolio.remote.ts` and `og-image.server.ts`. Frame sizes measured on the running site. The preview draws a placeholder where the site loads each project's image.
