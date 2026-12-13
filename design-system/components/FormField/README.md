# FormField

A field of the contact form: a blue label led by a red two-digit number, an input or textarea drawn as a single blue underline, and a red error line under it.

## When to use

For every input of the contact form ("Napisz do nas"), in its rows: name, company, email and phone side by side (`.form-pair`), then the message. Fields sit on `color-paper` inside the form card.

## Anatomy

- `.form-field`: a column in `color-mmbs-blue`.
- `label`: Rethink Sans 500, 15px (`field-label` style), 4px above the input, led by `<b>` with the field's number ("01"–"05") in `color-mmbs-red`, 13px bold, 0.5px tracking, 6px to the right.
- `input` / `textarea` (4 rows, no resize): transparent, no outline or shadow, only a 2px `color-blue-75` bottom border; padding 8px 2px 9px; 14px text in `color-ink` (`input` style); placeholder in `color-placeholder`.
- States: focus slides the text right (7px left padding) and turns the underline `color-mmbs-red` (0.2s); `aria-invalid="true"` turns it red; focused and invalid, it thickens to 4px.
- `.form-field-error`: a `<small>` 5px below, 12px / 1.35 `color-mmbs-red` (`caption` style), linked by `aria-describedby`.
- Layout: `.form-fields` stacks rows 18px apart; `.form-pair` is two columns 17px apart, one column at 600px and below.

## Tokens

`color-mmbs-blue`, `color-mmbs-red`, `color-ink`, `color-blue-75`, `color-placeholder`; type styles `field-label`, `input`, `caption`.

## What you supply

Per field: a key, the type (`text`, `email`, `tel`, `textarea`), `autocomplete`, the label, placeholder and error messages from `$t.contactForm.form[key]`, and the validation state (an error shows only once the field was touched). Every field is `required`.

## Do / Don't

- Do number the fields in form order with `padNumber` and keep the number `aria-hidden`.
- Do tie the error to its input with `aria-describedby` and `aria-invalid`.
- Don't add boxes, fills or a focus ring to the inputs: the underline is the control's edge (5.8:1 on paper) and its red state is the focus indicator.

## Source

Hand-written from `src/lib/ContactForm/ContactForm.svelte` (the `formField` snippet 91-134, styles 255-334; `.field` → `.form-field`, `.field-error` → `.form-field-error`) and `model.ts` (`CONTACT_FORM_ROWS`). `@tailwindcss/forms` sets `appearance: none` on the site's inputs; the preview draws the focus states statically and uses a 396px column, the fields' width inside the form at 1280px.
