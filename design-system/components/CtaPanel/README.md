# CtaPanel

`CtaPanel` is the "write to us" panel that closes the portfolio and FAQ pages: a blue-outlined box on a solid red shadow with a kicker, a one-line title and a `.button-primary` to the contact form.

## When to use

As the last section of a page that ends without the contact form: the portfolio page ("Twój projekt może być następny / Masz pomysł? Nadajmy mu formę. / Porozmawiajmy") and the FAQ page ("Masz inne pytanie? / Zapytaj. To nic nie kosztuje. / Napisz do nas"). The footer follows it.

## Anatomy

- `<section class="cta-panel section">`: flex row, space-between, 35px gap; padding 37px × `space-panel-x`; 3px `color-mmbs-blue` border; `radius-2xl`; `shadow-panel`; 100px margin below (75px at 600px and below).
- Left: `.cta-panel-kicker` (Rethink Sans 700, 11px, 1.4px tracking, uppercase, `color-mmbs-red`; the `kicker` style), then `.cta-panel-title` (Unbounded 400, `clamp(25px, 2.7vw, 39px)`, `color-mmbs-blue`, `space-icon` above; the `cta-title` style).
- Right: a `.button-primary` with an `ExternalLink` icon, never shrinking.
- At 600px and below it stacks, aligned left, padded 29px 25px.

## Tokens

`color-mmbs-blue`, `color-mmbs-red`, `color-white`, `space-panel-x`, `space-icon`, `radius-2xl`, `shadow-panel`; type styles `kicker`, `cta-title`, `button`.

## What you supply

`copy: { kicker, title, button }` from the dictionary (`$t.portfolio.cta`, `$t.faq.contact`). The link always goes to `/#contactUs`, the contact form on the home page.

## Do / Don't

- Do keep the title to one line at desktop widths, a question or a short invitation.
- Don't add a second button or body text; the home page's closing panel is a different, page-scoped block (`.home-cta`: 2px border, no shadow, a lead paragraph).

## Source

Hand-written from `src/lib/CtaPanel/CtaPanel.svelte` (class names prefixed: `.kicker` → `.cta-panel-kicker`, `.title` → `.cta-panel-title`). The preview drops the 100px page margin.
