# SectionTitle

`.section-title` is the `h2` that opens a section: blue Unbounded on a hand-drawn red double scribble that stretches to the title's width.

## When to use

At the top of each long section of a page: "Nasze realizacje", "Bezpłatna konsultacja", "Nasz zespół" on the home page.

## Anatomy

- Unbounded 400, `clamp(30px, 3vw, 42px)`, `color-mmbs-blue` (`section-title` style); `width: fit-content` so the scribble follows the words.
- `padding-bottom: space-eyebrow` (17px), then `::after`: a 13px-high strip from 3px left to 8px right of the text, painted with the `--scribble-underline` SVG (two red strokes, the second at 65% opacity) stretched to 100% × 100%.

## Tokens

`color-mmbs-blue`, `space-eyebrow`; type style `section-title`; the `--scribble-underline` motif, declared in `bundle.css` (it is an asset, not a token).

## What you supply

The title text in an `<h2 class="section-title">`; the section's content follows it, 25px below on the home page (`space-grid`).

## Do / Don't

- Do copy the scribble SVG as it is; never redraw it.
- Don't use it for panel or card headings (`CtaPanel`, the FAQ side panel have their own sizes and no scribble).
- The services process title "Jak to działa?" is a fixed 42px with a straight red underline: a page-scoped variant.

## Source

Hand-written from `src/app.css:18` (`--scribble-underline`) and `src/app.css:100-118`; usages in `src/routes/+page.svelte`.
