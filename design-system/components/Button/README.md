# Button

The site's two call-to-action links: `.button-outline`, a blue-outlined button that sits on a solid red offset shadow, and `.button-primary`, a solid blue button that turns red on hover.

## When to use

- `.button-outline` is the secondary action and the hero's main one: "Umów bezpłatną konsultację" (home hero), "Zobacz case studies" (portfolio hero).
- `.button-primary` closes a page or a panel: "Porozmawiajmy" in `CtaPanel` and the home CTA, "Napisz do nas" in the FAQ panel, "Wróć na stronę główną" on the 404 page.
- One of each per view at most; the primary is the thing the section is for.

## Anatomy

- A label in Rethink Sans 600 (`button` style, 16px), sentence case, verb first.
- An optional Lucide icon, 18px. In `.button-outline` it is `color-mmbs-red` and follows the label (14px gap); in `.button-primary` it inherits `color-white` (11px gap) and may lead, as the 404 page's `ArrowLeft` does.
- `.button-outline`: 2px `color-mmbs-blue` border, `radius-md`, padding `space-button-y` × `space-button-x`, `shadow-button`. Hover sinks it by `translate(3px, 3px)` onto `shadow-button-hover` (0.2s ease).
- `.button-primary`: `color-mmbs-blue` fill, `color-white` text, `radius-md`, the same padding, no shadow. Hover (when not disabled) fills it `color-mmbs-red` (0.2s ease).
- Focus: the global 3px `color-mmbs-red` outline, offset 3px.

## Tokens

`color-mmbs-blue`, `color-mmbs-red`, `color-white`, `radius-md`, `space-button-y`, `space-button-x`, `shadow-button`, `shadow-button-hover`; type style `button`.

## What you supply

An `<a>` (both are links on the site) or a `<button>` with the class, the label, and, if wanted, an inline Lucide SVG marked `aria-hidden="true"`. Page-specific padding tweaks stay with the page: the home hero CTA uses `13px 18px`, the home CTA's primary `10px 17px`.

## Do / Don't

- Do keep labels short and in sentence case: "Porozmawiajmy", "Let's talk".
- Do use `ExternalLink` for actions that jump to the contact form or leave the page and `ArrowDown` for in-page jumps, as the site does.
- Don't put a red shadow under `.button-primary`; the solid blue submit button of the contact form (`shadow-control`, `color-blue-hover` on hover) is its own control.
- Don't set `color-mmbs-red` text on `color-mmbs-blue` (2.00:1).

## Source

Hand-written from `src/app.css` (`.button-outline` 120-144, `.button-primary` 146-166); usages in `src/lib/CtaPanel/CtaPanel.svelte`, `src/lib/NotFound/NotFound.svelte`, `src/routes/+page.svelte` and `src/routes/portfolio/+page.svelte`. The preview draws the hover states statically.
