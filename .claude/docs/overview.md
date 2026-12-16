# MMBS - Project Overview

Company website for MMBS Studio (mmbs.pl). Marketing pages, a portfolio and a contact
form - no database, no auth.

## Stack

- **SvelteKit 2** + **Svelte 5** (runes mode syntax throughout: `$state`, `$derived`, `$props`)
- **Experimental features enabled**: remote functions and `await` in templates - see
  [remote-functions.md](./remote-functions.md)
- **Tailwind CSS 4** (via `@tailwindcss/vite`) plus scoped component `<style>` blocks - see
  Styling below; icons from **`@lucide/svelte`**
- **TypeScript**, ESLint + Prettier (tabs, single quotes)
- Hosted on **Vercel** - see [deployment.md](./deployment.md)

## Commands

- `nix-shell shell.nix` - optional dev shell with Node.js 26
- `npm run dev` - dev server
- `npm run build` - production build
- `npm run check` - `svelte-kit sync` + `svelte-check` (type checking)
- `npm run lint` / `npm run lint:fix` - Prettier check + ESLint
- `npm run format` - Prettier write

## Structure

- `src/routes/` - pages: `/` (home, featured projects, team, contact form), `/services`,
  `/portfolio`, `/faq`, `[...missing]` (404 catch-all), `/cgol` (Game of Life easter egg,
  not linked anywhere yet); `/portfolio/refresh-og-images` is the cron-only endpoint that
  refreshes the OG image cache
- `src/lib/` - components, re-exported from `src/lib/index.ts` (`Header`, `Footer`,
  `ContactForm`, `BackgroundDoodles`, `FAQ`, `CtaPanel`, `PageMeta`, `NotFound`;
  `TechnologiesCarousel` is used only by `Footer`)
- `src/shared/` - cross-cutting helpers (`format.ts` `padNumber`, `rotating-index.svelte.ts`
  `RotatingIndex` for the rotating hero words, which stay on the first word under
  `prefers-reduced-motion`, `contact.ts` `CONTACT_EMAIL`, `seo.ts`);
  `src/shared/server/` holds server-only code (reCAPTCHA assessment, DTO validation)
- `src/i18n/` - custom store-based i18n
- Aliases (svelte.config.js): `$shared`, `$i18n`, `$services` (currently unused - the
  `src/services` dir does not exist)

## Conventions

- **Comments: only when EXTREMELY necessary - code must document itself.** No comments
  that restate what the code/types already say, no section banners, no change logs, no
  commented-out code left "just in case". Prefer clear names, small functions and precise
  types over a comment. A comment earns its place only when it captures something the code
  cannot: a non-obvious _why_, a genuine gotcha, or an external constraint. When in doubt,
  delete it. Architectural rationale belongs in `.claude/docs/`, not inline.
- Nearly every route/component folder has a `model.ts` with its types, constants and pure
  data-shaping logic; the `.svelte` file consumes it.
- UI text is never hardcoded - components read the active locale's dictionary from the `$t`
  store exported by `$i18n`, e.g. `$t.header.nav.home` or, for dynamic text,
  `$t.portfolio.dates.range({ from, to })` (such fields are functions taking one options
  object). Translations are typed `as const` objects; English defines the shape and
  every other locale is `... as const satisfies TranslationDictionary`, so missing keys,
  wrong list lengths or mismatched signatures are compile errors. See
  [i18n.md](./i18n.md).
- Locale is a Svelte store (`currentLocale`), persisted via `src/shared/browser/local-storage.ts`.

## Styling

The design (Figma "MMBs odświeżenie", linked in the README) is a paper background
(`#fcfdf7`), blue `#1123af` and red `#c7263b`, Unbounded for headings and Rethink Sans for
text, hand-drawn red scribble underlines and offset box shadows. `design-system/` holds the
design system extracted from it (tokens, brand book, component previews, motifs and logos,
and `open-graph.md`, the spec for the share cards and the project images); keep it in step
with the code.

- `src/app.css` holds the tokens (`@theme`: `mmbs-blue`, `mmbs-red`, `paper`, `card` (the
  slightly different card surface), `ink`, `muted`, `font-unbounded`, `font-rethink`;
  `--header-height` 96 px / 84 px at <= 900 px; the `--scribble-underline` data URI), the
  shared component classes (`.section` page-width container, `.eyebrow` kicker,
  `.display-title` page h1 with a red `em`, `.section-title` scribbled h2,
  `.button-outline`, `.button-primary`), the keyframes used by more than one component
  (`heroReveal`, `wordSwap`, `orbitSpin`, `blobBreathe`, `floatChart`, `cursorMove`,
  `badgeRock`) and the global `prefers-reduced-motion` switch that turns every animation
  and transition off. The "write to us" panel that closes the portfolio and FAQ pages is
  the `CtaPanel` component.
- Section-specific styles live in each component's scoped `<style>` (breakpoints 900 px and
  600 px, as in the design). Avoid scoped class names that are also Tailwind utilities
  (`ring`, `hidden`, `shadow`, ...): Tailwind still matches them.
- The root layout renders `BackgroundDoodles` (fixed, decorative), the sticky `Header`,
  `<main id="main-content">`, then the `Footer`, whose `<footer>` landmark also holds the
  technologies strip (a marquee; a static wrapped grid under `prefers-reduced-motion`). Pages render
  only their sections, each using `.section` for its width; `<main>` deliberately has no
  `z-index`, so the easter-egg fade (`GameEntrance`, fixed) can cover the header. The
  wrapper uses `overflow-x: clip` (not `hidden`) so the sticky header keeps working.
- Fonts come from Google Fonts (`app.html`, Rethink Sans 400-700, Unbounded 400-500).

## Feature notes

- **SEO** (`src/shared/seo.ts`, `src/lib/PageMeta/`, `src/lib/server/og/`): `PAGES` in
  `seo.ts` lists the indexable routes. `/sitemap.xml` and `/og/[page].png` are
  `+server.ts` endpoints with `prerender = true`, so both regenerate on every build -
  there is no static sitemap and no external OG-image service. OG images are rendered
  with satori + `@resvg/resvg-js` (devDependencies) from the vendored brand fonts and
  logo PNG in `src/lib/server/og/assets/` (Unbounded 400, Rethink Sans 600; their `kern`
  lookups are emptied, because satori measures words unkerned but draws them kerned). The layout
  (`og-image-element.ts`: dotted paper, blue card with a red offset shadow, kicker, title
  and a red emphasis with the arc underline, as specified in `design-system/open-graph.md`)
  takes its text from `meta.<page>.og` in the **English**
  dictionary (URLs carry no locale, so crawlers get the default locale). Every page renders
  `<PageMeta page="…" />` instead of a hand-written `<svelte:head>`; it emits the
  title/description, canonical link and OG/Twitter tags (site_name, locale +
  alternates, image dimensions, and an image alt built from the same English OG copy) with
  absolute URLs based on `SITE_ORIGIN`.
  All pages are **fully prerendered** (`prerender = true` in `src/routes/+layout.ts`;
  the `[...missing]` 404 catch-all opts out) and served as static HTML from the CDN -
  keep new pages prerenderable or opt them out explicitly. Heading rule: exactly one
  `<h1>` per page - the hero title (`.display-title`); project/member names are `h2`/`h3`.
  The Organization JSON-LD (address, e-mail, social profiles) is in `src/app.html`.

- **Portfolio** (`src/routes/portfolio/`): items are declared in `model.ts`
  (`portfolioListBase`), sorted most recent first (`byMostRecent`: by end date, ongoing
  `'now'` items on top, then by start date), paginated client-side (`PAGE_SIZE`, 4 per
  page). Every entry is rendered on every page and the ones outside the current page get
  `hidden`, so the prerendered HTML carries all items and every deep-link id (the
  prerenderer fails the build on a `/portfolio#<key>` link without a matching id). Each
  item carries only structural data (url, dates, labels, priority, media urls, image position); its
  visible text lives in the dictionary under `$t.portfolio.projects[item.key]`.
  - **Preview images** are rendered by `ProjectImage.svelte` (shared with the home page):
    either a static `ogImageReplacement` asset or the site's Open Graph image, resolved by
    the `getOgImage` remote query (`portfolio.remote.ts`) awaited in the template inside a
    `<svelte:boundary>` with a skeleton `pending` snippet. A site without an `og:image`
    needs an `ogImageReplacement`. When the lookup fails or the image does not load,
    `ProjectImage` draws the project poster: a dotted ground plus, in a slot at least 260 px
    high, the name, the first tag and (in portfolio entries) `MMBS / NN`. An item's optional
    `imagePosition` sets `object-position` for pictures whose subject sits off-centre.
  - **OG image cache** (`og-image.server.ts`): scrape results are kept in the Vercel
    Runtime Cache for 48 h, so visitors do not trigger a scrape. A daily Vercel cron
    (`vercel.json`) calls `/portfolio/refresh-og-images`, which re-scrapes every item
    without an `ogImageReplacement`; a failed scrape keeps the previous entry. See
    [deployment.md](./deployment.md).
  - **Home page section** ("Our Projects", right under the hero): `getHomePortfolioItems()`
    returns at most `HOME_PORTFOLIO_LIMIT` items sorted by `priority` (higher first), then
    most recent first. `priority` affects only this section - the portfolio page ignores it.
    The first item is the large featured tile. The hero proof stats count from the same
    list: delivered products are all items, "partner from idea to launch" is the items
    labelled `Label.PARTNER` (`getPartnerPortfolioItems()`).
  - **Deep links**: every item on the portfolio page has `id={key}`, and the home tiles
    link to `/portfolio#<key>`. An effect on the URL hash switches to the linked item's
    page, opens its description and scrolls to it (also for hash changes on the page).
  - **rkwk** has no entry in `portfolioListBase` - that client project was paused in 2026
    and is not expected to return. Its texts (`projects.rkwk`) and image
    (`static/portfolio/rkwk/`) are kept; do not re-add the entry unless told otherwise.
  - **hyzo** and **oddamButelki** were added before their public launches. Neither site
    exposes an `og:image`, so both use a screenshot as `ogImageReplacement` (Hyzo: the
    landing hero; Oddam butelki: the "coming soon" page). `hyzo` has `priority: 1` because
    it is the only one of the two with a live site, which makes it the featured home
    tile. When Oddam butelki launches, replace its screenshot, refresh its description
    (it says the app is being prepared for launch and leaves out payments at the client's
    request) and reconsider the priorities; once a site gains an `og:image`, drop its
    replacement so the scraper takes over. Both are also in the portfolio hero showcase
    (`SHOWCASE_KEYS`), which renders images through the same `ProjectImage` fallback.
- **Hash links across pages** (`/#contactUs`, which is the contact form itself, not the
  consultation section around it, `/portfolio#<key>`): `app.css` sets
  `scroll-behavior: smooth` and a `scroll-padding-top` of the sticky header's height
  site-wide, but SvelteKit records the scroll position right
  after jumping to a hash and restores it a moment later, which rolls a smooth scroll back
  to where it started. `onNavigate` in `src/routes/+layout.svelte` therefore switches to
  instant scrolling for navigations whose target has a hash. Same-page hash links stay
  smooth. On a first load whose saved or browser locale is not English, `loadLocale` scrolls to
  the hash target again after the switch, because the browser jumped to it in the
  prerendered English layout.
- **Contact form** (`src/lib/ContactForm/`): svelte-forms-lib + yup for client-side
  validation (`model.ts`), reCAPTCHA Enterprise token fetched in the browser, then the
  `sendEmailRequest` remote command (`contact-form.remote.ts`) re-validates the payload
  (class-validator), scores the token server-side and sends the email with nodemailer via
  `mail.mmbs.pl`. The form's rows (email and phone share one) are `CONTACT_FORM_ROWS` in
  `model.ts`; after a successful send it resets and shows a `role="status"` thank-you
  message until the user edits it again.
- **Services** (`src/routes/services/`): each card is an `<article>` with a transparent
  full-card toggle button (`aria-pressed`); hover (on hover-capable pointers), keyboard
  focus or the pressed state flips it. The back face is hidden only visually, so the
  description stays in the accessibility tree. The "tap to see the details" hint is shown
  only on touch screens (`hover: none`).
- **FAQ** (`src/lib/FAQ/`): an accordion with the first item open and one open at a time;
  closed answers are `inert`. The why-us illustration is real text (`$t.faq.why`).
- **Game of Life easter egg** (`src/routes/cgol/`): a full-screen canvas overlay. The root
  layout renders no Header/Footer on this route, so nothing focusable sits under it.
  - **Trigger** (`trigger/`, used by the home page's "Our Team" section): clicking the team
    photos in the order Maciej, Maja, Bartek, Szymon (`EASTER_EGG_SEQUENCE`) flips each photo
    (`rotateX`, `MemberPhoto.svelte`) to a running oscillator from `consts/oscillators.ts`,
    four distinct ones per run. A wrong click flips everything back (clicking Maciej restarts
    the sequence). After the last flip the page fades to black (`GameEntrance.svelte`),
    `easter-egg-found` is saved in **sessionStorage** (`src/shared/browser/session-storage.ts`,
    prefixed like the localStorage keys) and the app navigates to `/cgol`. The helpers fail
    soft; if the browser blocks storage the flag is kept in memory for the current visit,
    so the client-side navigation still unlocks the game. The photos are
    deliberately undiscoverable: default cursor, not focusable, back face `aria-hidden`, and
    the click handler carries a `svelte-ignore` for the keyboard/role a11y warnings.
  - **Gate** (`+page.svelte`, `+page.ts`): the route has `ssr = false`, so the prerendered
    `cgol.html` is an empty shell. Its `load` returns `unlocked` from the session flag: the
    game (`Game.svelte`) renders only when it is set, otherwise the page shows the same
    `NotFound` component (`src/lib/NotFound/`) as the `[...missing]` catch-all. The root
    layout drops Header/Footer only for an unlocked `/cgol` (`page.data.unlocked`), so the
    locked route looks exactly like any other missing page.
  - **Oscillators** (`consts/oscillators.ts`) were verified by simulation like the presets
    (exact period, never dies or emits, fits 16x16); pulsar and pentadecathlon reuse the
    preset rows. The cards size each pattern to the union of its phases over 60 generations.
  - **Controls** (`game/gestures.ts`): left click / tap adds a cell, left drag / one-finger
    drag paints a line of cells, right drag / two-finger drag pans, wheel / pinch zooms
    around the cursor or finger midpoint. A touch only starts painting after moving past a
    small slop, so a two-finger gesture never leaves a stray cell. Esc or the close button
    exits: `history.back()` when the previous entry is known to be the page the user came
    from, otherwise `/`.
  - **Sim loop** (`+page.svelte`, `model.ts`): fixed-step accumulator with an interval of
    10 ms - 10 s, set in a number input that applies on Enter / blur / arrow keys (not
    per keystroke, so typing 2000 never briefly runs at 2 or 20 ms) and clamps to the
    range. Work per frame is capped both by tick count and
    by an 8 ms budget, so a large world lowers the tick rate (visible as tps) instead of
    the frame rate.
  - **Presets** (`consts/patterns.ts`): plaintext rows, x = column, y = row (down). Each
    was verified by simulation (periods and displacements; R-pentomino 116 cells at gen
    1103, acorn 633 at gen 5206, diehard dies at gen 130). Re-verify any pattern you edit.
    Loading a preset replaces the world and recenters the camera. A random preset is loaded
    in `onMount` (client-only, so the prerendered page does not bake in one choice).
  - **Mobile layout**: below `sm` the preset buttons stack in a column above play/pause and
    the interval field stretches across the row. Button size follows the pointer type, not
    the width: compact sizes are `sm:pointer-fine:*` only, so touch screens (including
    phones in landscape and tablets) keep 36-44 px targets. The same rule decides when the
    arrow button that hides the presets exists: everywhere except `sm:pointer-fine`
    (desktop with a mouse always shows them). The whole overlay is `touch-none`, so
    double-tap or pinch over the controls cannot zoom the page; the interval input is
    `select-text` because an inherited `user-select: none` blocks typing in iOS Safari.
