# ServiceCard

A square card on the services page that shows a service's drawing and name on its front and flips, on hover, keyboard focus or a tap, to a blue back face with the description.

## When to use

One card per service in the `.services-grid` (3 columns, 2 at 900px and below, 1 at 600px and below; `space-grid` gaps): "Strony internetowe", "Sklepy internetowe", "SEO / SEM", "Logo i identyfikacja wizualna", "Design", "Tworzenie aplikacji".

## Anatomy

- `article.service-card`: `aspect-ratio: 1` (1.05 at 600px and below), 3px `color-mmbs-blue` border, uneven corners `8px 13px 7px 11px`, `color-card` fill, `shadow-tile`, centred text, `container-type: inline-size` so the back face scales with the card (`cqi`).
- `.service-front`: the padded number (`.service-number`, Unbounded 13px, `color-mmbs-red`, top-left), the drawing (78% × 71%, `object-fit: contain`, `mix-blend-mode: multiply` so it takes the card's colour), the name as an `h2` (Rethink Sans 600, 22px, `color-mmbs-blue`; the `card-heading` style) and the touch-only hint "dotknij, żeby poznać szczegóły" (12px, `color-hint`, a 14px `ExternalLink`), hidden on hover-capable pointers.
- `.service-back`: `color-mmbs-blue` ground, `color-white` text; the number again in white, a second number in `color-red-on-blue` (Unbounded 13px), the name at `clamp(20px, 6.7cqi, 26px)` weight 500, the description at `clamp(14px, 4.4cqi, 17px)` / 1.45, the signature "MMBS / OFERTA" (11px, `color-white-65`, bottom-right) and a 3px `color-mmbs-red` bar, 34% wide, bottom-left.
- `.service-toggle`: a transparent button over the whole card with `aria-pressed` and an `aria-label` ("Strony internetowe - pokaż szczegóły").
- States: hover (hover-capable pointers only) lifts the card 4px onto `shadow-card-hover` and flips it; `.active` (pressed) or keyboard focus flips it without the lift, focus also drawing the 3px `color-mmbs-red` ring around the whole card. The flip is a 0.28s cross-fade with a small `rotateY`.

## Tokens

`color-mmbs-blue`, `color-mmbs-red`, `color-card`, `color-white`, `color-white-65`, `color-red-on-blue`, `color-hint`, `space-grid`, `shadow-tile`, `shadow-card-hover`; type style `card-heading`.

## What you supply

The number (two digits, `padNumber`), the drawing (a WebP line drawing on a light ground, `alt=""`), the title and the description from `$t.services.cards`, and the pressed state: one card at a time is `.active`, toggled by its button.

## Do / Don't

- Do keep the description in the accessibility tree: the back face is hidden only visually, and the front number, drawing and duplicated title are `aria-hidden`.
- Do keep the hint for touch screens only (`hover: none`).
- Don't put `color-mmbs-red` text on the blue back; use `color-red-on-blue`.

## Source

Hand-written from `src/routes/services/+page.svelte` (markup 46-77, styles 243-435 and the 900/600px rules). The preview shows the second card pressed and uses a drawn placeholder for the service drawings (`static/services/*.webp`); the preview has no script, so its toggles do not switch.
