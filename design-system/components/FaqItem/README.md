# FaqItem

An item of the FAQ accordion: a numbered question in a blue-outlined card that opens, one at a time, to show its answer, turning its border red and tilting slightly.

## When to use

For the questions on the FAQ page, stacked in `.faq-accordion` with `space-list` (13px) between them; the first item starts open.

## Anatomy

- `.faq-item`: 2px `color-mmbs-blue` border, uneven corners `7px 11px 7px 10px`, `color-card`. Open (`.open`): border `color-mmbs-red`, `shadow-active`, `rotate(-0.25deg)` (0.22s).
- The question is an `h3` holding a full-width `button.faq-item-question` (`aria-expanded`, `aria-controls`): a grid of `47px 1fr 36px`, 13px gap, padding 20px 21px, `color-mmbs-blue`; its focus ring is inset (−7px).
  - `.faq-item-number`: the padded number, Unbounded 12px `color-mmbs-red` (`index` style).
  - `strong`: the question, Rethink Sans 600 18px (15px at 600px and below; the `question` style).
  - `.faq-item-toggle`: a 34px circle, 2px blue border, a 20px red `ChevronDown`; open, a `Minus` on `color-red-08`, turned 4°.
- `.faq-item-answer` (`role="region"`, `aria-labelledby` the question): opens by animating `grid-template-rows` 0fr → 1fr (0.35s); the paragraph is indented 81px (to the question's text) and 70px from the right, line-height 1.55, 24px below when open, `inert` when closed. Bold facts in it are `<b>` in `color-mmbs-blue` at 600.

## Tokens

`color-mmbs-blue`, `color-mmbs-red`, `color-card`, `color-red-08`, `color-ink`, `radius-md`, `radius-round`, `shadow-active`, `space-list`; type styles `index`, `question`, `body`.

## What you supply

The question and the answer (`$t.faq.items`; answers may hold `<b>` for the one fact that matters), the item's index for the number and ids, and the open state: one item open at a time, clicking the open one closes it.

## Do / Don't

- Do keep one fact bold per answer: "przygotujemy <b>darmową, indywidualną wycenę.</b>"
- Do keep closed answers `inert` so their links are not focusable.
- Don't open several items at once or animate the height directly; the grid-row trick is what keeps it smooth and reduced-motion safe.

## Source

Hand-written from `src/lib/FAQ/FAQ.svelte` (markup 57-91, styles 301-402 and 444-457; `.accordion` → `.faq-accordion`, `.item` → `.faq-item`, `.number` → `.faq-item-number`, `.toggle-icon` → `.faq-item-toggle`, `.answer` → `.faq-item-answer`). The preview sets the accordion to 793px, its column width at 1280px.
