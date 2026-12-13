# OgImage

The social share card of a page (its `og:image`): the site's closing panel at twice its phone size, a blue-outlined paper card with a red offset shadow on a dotted ground, holding the logo, an eyebrow kicker and a two-part display title with the red arc.

## When to use

Once per page in `PAGES` (`src/shared/seo.ts`): home, services, portfolio and FAQ; the 404 page reuses the home card. It is a build artefact, rendered to a 1200×630 PNG by `src/lib/server/og/og-image-element.ts` with satori and prerendered at `/og/<page>.png`. It is never shown on the site itself.

## Anatomy

Laid out at 600×315 CSS px from the system's values at 600px and below, exported at 2×. Canvas values:

- Ground: `color-paper` with the hero dot grid (2.4px dots every 32px, `color-blue-20`), 36px gutter (2× `space-gutter-mobile`).
- Card: 6px `color-mmbs-blue` border, 16px radius (2× `radius-2xl`), `16px 18px 0` `color-mmbs-red` shadow (2× `shadow-panel`), `color-paper` fill, padding 58px 50px (2× `CtaPanel` on a phone). The safe area inside is x 92-1108, y 100-530.
- Head row: the wordmark 164px wide, top left; optionally the domain, 24px Rethink Sans 600 blue, right.
- Copy block, at the bottom: the kicker (`eyebrow` at 2×: 24px, 600, 2.8px tracking, uppercase, red, 34px below); the statement (`display` at 70px, line-height 1.18, blue, balanced, at most two lines); the emphasis (`display-emphasis` at the same 70px, red, one line, full stop) with the arc under it (20px high, 6px thick).

## Tokens

`color-paper`, `color-mmbs-blue`, `color-mmbs-red`, `color-blue-20`, `space-gutter-mobile`, `space-eyebrow`, `radius-2xl` (`radius-og-card` at 2×), `shadow-panel` (`shadow-og-card` at 2×); type styles `eyebrow`, `display`, `display-emphasis`; families `unbounded`, `rethink`.

## What you supply

The English copy from `meta.<page>.og` in `src/i18n/translations/en-US.ts`: `{ kicker, title, emphasis }`, for example "Selected work" / "We don't just make websites." / "We build things that work.". The logo file and the domain come from the renderer (`render-og-image.ts`).

## Do / Don't

- Do keep every length at exactly 2× a token or phone value; one 1× value among 2× values is what makes a card look off-brand.
- Do keep the statement and the emphasis the same size; shorten copy that does not fit in two plus one lines.
- Do use the arc under the emphasis: the card stands in for the page's `h1`.
- Don't use the section-title scribble, and don't draw doodles over the card.
- Don't set text under 24px on the canvas (12px in a feed), and don't use red below 24px or weight 600.
- Don't translate the card: URLs carry no locale, so it is English only.

## More

The full rules, the looked-up project images (frames, loading state, the project poster fallback, replacement screenshots) and the reasoning behind each value are in `open-graph.md`.

## Source

Hand-written from `open-graph.md`; renderer in `src/lib/server/og/`. The preview uses the home card's copy ("Design · code · launch" / "From the first sketch" / "to a working product."), drawn in HTML with `bundle.css` (`.eyebrow`, `.display-title` and its arc) and scaled to fit; the wordmark is a 240px copy of `mmbs-logo.png`.
