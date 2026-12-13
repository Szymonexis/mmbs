# DisplayTitle

`.display-title` is the page's one `h1`: a plain statement in blue Unbounded, then an emphasis line in red Rethink Sans 600 with a hand-drawn arc under it.

## When to use

Exactly once per page, in the hero, under an `.eyebrow`: "Wszystko jasne? / Za chwilę będzie." (FAQ), "Pomysł to początek. / My dowozimy resztę." (services), "Nie robimy tylko stron. / Budujemy rzeczy, które działają." (portfolio).

## Anatomy

- The `h1`: Unbounded 400, `clamp(39px, 4vw, 60px)`, line-height 1.18, `color-mmbs-blue` (`display` style).
- A `<br />`, then an `<em>`: Rethink Sans 600 at the same size, `font-style: normal`, `color-mmbs-red` (`display-emphasis` style). The emphasis line ends in a full stop.
- `em::after`: the arc, a 10px-high box 8px below the line with a 3px `color-mmbs-red` top border and `radius-round`.

## Tokens

`color-mmbs-blue`, `color-mmbs-red`, `radius-round`; type styles `display`, `display-emphasis`; families `unbounded`, `rethink`.

## What you supply

The two lines of copy: `<h1 class="display-title">Statement<br /><em>Emphasis.</em></h1>`. Pages may resize it: the FAQ hero uses `clamp(40px, 4.2vw, 62px)`, the home hero line-height 1.23, and at 600px and below the pages fix it at 35-38px.

## Do / Don't

- Do keep it to two short lines; the emphasis line is the promise.
- Don't set the emphasis in Unbounded or in blue, and don't bold Unbounded.
- Variants stay page-scoped: the services `h1` swaps the arc for a single-stroke scribble (500×11), and the home hero replaces the `em` with a rotating red word (`.hero-word`) between two blue lines.

## Source

Hand-written from `src/app.css:73-98`; usages in `src/lib/FAQ/FAQ.svelte`, `src/routes/services/+page.svelte`, `src/routes/portfolio/+page.svelte`, `src/routes/+page.svelte`, `src/lib/NotFound/NotFound.svelte`.
