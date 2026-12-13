# Footer

The blue band at the foot of every page: the white MMBS Studio logo, the company's legal details in two columns of small white text, and white social icons.

## When to use

Once, at the end of every page (the root layout renders it after `<main>`), directly under the technologies marquee that the same `<footer>` landmark holds. It is not shown on the unlocked `/cgol` easter egg.

## Anatomy

- `.site-footer`: a grid of `145px 1fr 1fr auto`, 30px gaps, centred; padded 26px top and bottom and aligned to the 1280px content width (`max(space-gutter, (100vw - container-width) / 2)`), with at least 96px on the right to keep the social links clear of the reCAPTCHA badge; `color-mmbs-blue` ground, `color-white` text at 12px.
- `.site-footer-logo`: the blue wordmark at 120px wide, turned white with `filter: brightness(0) invert(1)`.
- `.site-footer-company`, `.site-footer-address`: three lines each, line-height 1.4 ("MMBS Studio jest marką / Innovio Szymon Kaszuba-Gałka / NIP: 7272867774"; "REGON: 524884230 / al. Adama Mickiewicza 4 m. 5 / 90-050 Łódź, Polska").
- `.site-footer-social`: GitHub, Instagram, LinkedIn, Trustpilot and Facebook, 25px images 10px apart, whitened the same way, opening in a new tab.
- Focus turns `color-white` inside the band (11.15:1 on blue).
- At 900px and below: `120px 1fr auto`, the two text blocks stacked in the middle column, the icons top-right. At 600px and below: `100px 1fr`, a 100px logo, the icons on their own row.

## Tokens

`color-mmbs-blue`, `color-white`, `space-gutter`, `container-width`; type style `caption` (12px / 1.4 here).

## What you supply

The logo file (`static/mmbs-logo.webp`, the blue wordmark), the five social links with their icon files (`static/links/*.svg`) and `alt` texts ("MMBS Studio Github", ...), and the legal lines from `$t.footer`.

## Do / Don't

- Do whiten the brand's own files with the filter; never redraw the logo or recolour it in code.
- Don't add navigation or a second row of links: the header carries navigation.
- Don't drop the right padding while the reCAPTCHA badge is on the page.

## Source

Hand-written from `src/lib/Footer/Footer.svelte` and `model.ts` (`.footer` → `.site-footer`; `.logo`, `.company`, `.address`, `.social` prefixed with `site-footer-`). The preview inlines a 240px copy of `src/lib/server/og/assets/mmbs-logo.png` (the same wordmark as `static/mmbs-logo.webp`) and the five `static/links/*.svg` files unchanged; it leaves out the technologies marquee above the band (`src/lib/TechnologiesCarousel`).
