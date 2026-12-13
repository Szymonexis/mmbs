# Logos

The MMBS Studio wordmark: a heavy geometric "MMBS" (the M's doubled first stroke stands for the second M) over "STUDIO" in thin, widely tracked capitals. It is single ink. On the site it appears only in `color-mmbs-blue` on paper or in white on the blue footer. The site has no separate symbol, so the favicon is the same wordmark centred on a paper square.

## Files

| File                             | What it is                                                                                                              | Use it for                                                                                                                                                                       |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `mmbs-studio-wordmark-blue.svg`  | The wordmark in `color-mmbs-blue` (`#1123af`) on a transparent ground, 1980×1010 viewBox cropped to the drawing         | Any light ground: `color-paper`, `color-card`, white. The default.                                                                                                               |
| `mmbs-studio-wordmark-white.svg` | The same drawing in `color-white` (`#ffffff`)                                                                           | `color-mmbs-blue` grounds: the footer band, a `.button-primary`-blue panel. Matches the site's whitened footer logo.                                                             |
| `mmbs-logo.webp`                 | The site's raster, 5516×2859, blue ink (`rgb(17 35 175)`) on transparent, copied from `static/mmbs-logo.webp`           | What the site itself loads: the header (`src/lib/Header/Header.svelte:59`), the footer (`src/lib/Footer/Footer.svelte:11`), the Organization JSON-LD `logo` (`src/app.html:31`). |
| `mmbs-logo.png`                  | 720×373 PNG of the same wordmark, blue on transparent, copied from `src/lib/server/og/assets/mmbs-logo.png`             | The Open Graph renderer only (satori takes PNG, not WebP): `src/lib/server/og/render-og-image.ts:7`.                                                                             |
| `favicon.svg`                    | `static/favicon.svg` unchanged: the blue wordmark (`translate(60 320) scale(0.54)`) on a 1200×1200 `color-paper` square | Browser tab and app icons (`src/app.html:5-9`, `static/site.webmanifest`). Never as a logo inside a layout.                                                                      |

The two SVG wordmarks carry the favicon's path byte for byte (`fill-rule="evenodd"`, 10,500 characters of path data). Only the paper square and the placement transform were dropped and the viewBox cropped to the path's bounds (x 10.3–1989.1, y 15.0–1023.0). Prefer the SVGs for anything new: they are sharp at every size and weigh 10.7 KB against the WebP's 307 KB.

## Where the site places it

| Place                        | Width × height                              | Source                                                                                      |
| ---------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Header, above 900px          | 96 × 50px                                   | `Header.svelte:59` (`width="96" height="50"`), `:122-125`                                   |
| Header, 900px and below      | 82px wide                                   | `Header.svelte:191-196`                                                                     |
| Footer band, above 900px     | 120 × 62px, white                           | `Footer.svelte:11`, `:52-56`                                                                |
| Footer band, 600px and below | 100px wide, white                           | `Footer.svelte:105-112`                                                                     |
| Share card                   | 164 × 85px, blue, top-left of the safe area | `open-graph.md` (2× the 82px header logo); drawn by `src/lib/server/og/og-image-element.ts` |

In the header it links home and sits left of the nav. In the footer it heads the legal lines (a 145px grid column, `Footer.svelte:41`).

## Clear space

Keep at least 24px clear on every side, or 0.4 × the wordmark's height on large layouts, whichever is more. That is the tightest the site goes: the footer's 24px left padding beside the 120 × 62px wordmark (`Footer.svelte:44`, 24/62 ≈ 0.39). The header leaves 23px above and below its 50px-high logo in the 96px bar (`header-height`). No text, rule, icon or doodle may enter that space.

## Minimum size

82px wide (about 42px high): the smallest the site renders it, the header logo at 900px and below (`Header.svelte:195`). The thin "STUDIO" line sets this floor. The favicon is the only smaller use and has its own file (`favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png` and the `android-chrome-*` icons in `static/` are the same paper-square image).

## Colour and filters

- Blue (`color-mmbs-blue`) or white (`color-white`), nothing else. Never red, never a gradient, never a tint, never a stroke or a shadow. Never set it in `color-ink`.
- Contrast: blue on `color-paper` 10.9:1, blue on `color-card` 10.75:1, white on `color-mmbs-blue` 11.15:1.
- The site gets white by filtering the blue WebP: `filter: brightness(0) invert(1)` (`Footer.svelte:55`; the footer's social icons get the same filter, `:75`). In new code use `mmbs-studio-wordmark-white.svg` instead; filtering is only for the raster.
- These files are images and cannot inherit `currentColor` in an `<img>`. Pick the file for the ground rather than recolouring in CSS.

## Don't

- Don't redraw, retype or re-space the wordmark, and don't set "MMBS Studio" in Unbounded as a stand-in. Use these files.
- Don't stretch, skew, outline, rotate or tilt it. Unlike cards and labels, the logo never takes the system's ±1-5° tilts.
- Don't place it on photos, on the dot grid or over doodles. Its grounds are `color-paper`, `color-card`, white and `color-mmbs-blue`.
- Don't crop off "STUDIO" to make a symbol. The site has none.
