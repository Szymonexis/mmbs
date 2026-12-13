# Eyebrow

`.eyebrow` is the small red uppercase kicker that sits above a page's `h1` and names what the page is about.

## When to use

Once per hero, directly above the `.display-title`: "Co możemy dla Ciebie zrobić" (services), "Wybrane realizacje" (portfolio), "Pytania i odpowiedzi" (FAQ), "Błąd 404". The home hero uses the same class at 13px with 1.2px tracking and 18px below it, for "projektujemy · kodujemy · wdrażamy".

## Anatomy

- Rethink Sans 600, 12px, letter-spacing 1.4px, `text-transform: uppercase`, `color-mmbs-red` (`eyebrow` style).
- `display: flex` with a 9px gap, so an inline icon or mark can sit beside the words.
- `space-eyebrow` (17px) below it.

## Tokens

`color-mmbs-red`, `space-eyebrow`; type style `eyebrow`.

## What you supply

A `<p class="eyebrow">` with the kicker written in sentence or lower case in the dictionary: the CSS uppercases it. Words separated by a middle dot (`·`) when they are a sequence.

## Do / Don't

- Do keep it to a few words.
- Don't type it in capitals in the copy; don't use it as a heading (it is not one).
- Smaller kickers inside panels (`CtaPanel`, the contact form, the FAQ counter) are 11px at 600-700: they are their own classes, not `.eyebrow`.

## Source

Hand-written from `src/app.css:61-71`; the home variant from `src/routes/+page.svelte:207-212`.
