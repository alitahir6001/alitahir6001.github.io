---
name: pakfro-site-architecture-contract
description: Load-bearing design decisions and invariants of the pakfro.dev Console Dossier site — the window.* global namespace, load-bearing script order in _template.html, one prerendered HTML file per route, esbuild non-bundled build, useReveal, and the known-weak points. Use when adding a page or route, touching _template.html, prerender.mjs or build.mjs, debugging "X is not defined" / blank page / wrong page rendering, or wondering why the site has no bundler or modules.
---

# pakfro-site architecture contract

The decisions that hold this site together, why they were made, and what breaks if you
violate them. This is a **static, no-backend, React-via-script-tag SPA** — most modern
React instincts are wrong here.

**Not this skill?** Commands and troubleshooting → `pakfro-site-runbook`. Whether you're
even allowed to make the change → `pakfro-site-change-control`. Page copy →
`console-dossier-content-reference`.

## The shape of the thing

```
_template.html  (the build fills it in once per page → index.html, <page>/index.html)
  ├─ <head>: JetBrains Mono (vendor/fonts/fonts.css) + React 18.3.1 + ReactDOM 18.3.1
  │          production UMD, all self-hosted in vendor/  →  global React / ReactDOM
  └─ <body>: <div id="root"> + ten plain <script> tags, in a LOAD-BEARING ORDER:
       tweaks-panel → cd-theme → cd-home → cd-detail → cd-projects →
       cd-fieldnotes → cd-trajectory → cd-about → cd-contact → cd-app  (LAST)
```

Each `build/*.js` is the esbuild-transpiled, minified output of the matching `*.jsx` at
the repo root. **No bundling. No modules. No imports.** Files communicate through a
shared `window.*` namespace.

## Invariant 1 — the global namespace

Every page file ends by publishing itself:

```js
window.Projects = Projects;   // cd-projects.jsx, cd-home.jsx, cd-about.jsx, …
```

`cd-theme.jsx` publishes the shared kit in one call:

```js
Object.assign(window, { OXBLOOD, useReveal, GlobalStyle, StatusBar, Foot });
```

`CD_NAV` and `StatusClock` are **not** exported — they are used only inside
`cd-theme.jsx`. `tweaks-panel.jsx` publishes `useTweaks`, `TweaksPanel`, `TweakSection`,
`TweakRow`, `TweakSlider`, `TweakRadio`.

**Why:** the site predates any build step and was authored to run from a plain file
server. Keeping globals meant the esbuild step could be added later with zero code
changes (`bundle: false`), and it keeps output debuggable as ten small files.

**Violate it and:** a page that forgets `window.X = X` throws `X is not defined` in
`cd-app.jsx` and the whole app fails to render — blank page, not a partial one.

## Invariant 2 — script order in `_template.html`

Order is: definitions before use, `cd-app` last.

- `tweaks-panel` and `cd-theme` define globals every page reads.
- `cd-app.jsx` calls `ReactDOM.createRoot(...).render(<App />)` at module top level, so
  by the time it runs, every `window.Page` must already exist.

**Violate it and:** `ReferenceError` at load, blank page. This is why `build.mjs` says
its own `ENTRIES` order is cosmetic — **the order that matters lives in `_template.html`.**

## Invariant 3 — the build is committed output

GitHub Pages serves this repo's files directly. There is no server-side build. So
`build/*.js`, like the generated HTML, is a **committed artifact**, and a `.jsx` edit is only real once rebuilt.
`bundle: false` is deliberate; adding `--bundle` would wrap each file in its own scope
and silently break every global. See `pakfro-site-change-control` for the commit gate
and `pakfro-site-runbook` for the commands.

## Invariant 4 — one URL and one HTML file per page (ADR-0018)

`ROUTES` in `cd-app.jsx` is the only list of pages: `{ path, Page, title, description }`.
Two things read it:

- **The build.** `prerender.mjs` loads `build/*.js` in a Node sandbox with no `document`,
  renders `<App />` per route into `_template.html`, and writes `index.html`,
  `<page>/index.html` and `sitemap.xml`. Titles, descriptions and paths must be unique or
  the build fails.
- **The browser.** `currentRoute()` matches `location.pathname` exactly; an unknown path
  renders Home. Links are plain hrefs (`/projects/`), so navigation is a page load.

What follows from it:

- **Page code runs without a browser during the build.** Nothing may touch `document`, or
  the clock, while rendering; put it in an effect. `StatusClock` shows how.
- It uses `createRoot`, not `hydrateRoot`: React replaces the prerendered HTML. Switching to
  hydration would mismatch on the clock.
- Asset paths and links are absolute (`/images/…`), because pages live at different depths.
- `_template.html`'s `<noscript>` style un-hides `data-reveal` content when JS is off.
- Old `#/page` links are redirected by `legacyPath()`, which keeps the old router's substring
  match. **Don't remove it**: those links are already out in the world.

## Invariant 5 — CSS lives in exactly one place

All site CSS is a template literal inside `GlobalStyle()` in `cd-theme.jsx`, rendered as
a `<style>` tag. Colors come from `OXBLOOD.vars` — CSS custom properties (`--paper`,
`--accent-ink`, `--rule`…) spread onto the root `.cd` element in `cd-app.jsx`, alongside
`--glow` (from the Tweaks panel) and the `data-frame` / `data-space` attributes that
drive framing and vertical rhythm.

**Violate it and:** styles split across files with no cascade guarantee, and the Tweaks
panel's variables stop applying.

## Invariant 6 — `useReveal` is rect math, not IntersectionObserver

```js
if (el.getBoundingClientRect().top < h * 0.92) el.classList.add('is-in');
```

Runs on mount, at +60 ms, at +320 ms, and on scroll/resize (rAF-throttled). It **only
ever adds** `.is-in`, so revealed content never flickers back out.

**Why:** IntersectionObserver proved unreliable inside sandboxed preview iframes. Every
page calls `useReveal('<page-key>')` once at the top of its component, and every element
that should animate in carries `data-reveal`. **A new page that forgets `useReveal` will
render its `data-reveal` elements permanently invisible** — this is the most likely
"my new page is blank but there are no errors" cause.

## Adding a new page — the four touches

Miss any one and you get a blank page or a `ReferenceError`.

1. **Create `cd-<name>.jsx`** at the repo root. Call `useReveal('<name>')` first thing;
   render `<StatusBar station="…" cur="<navkey>" />` at the top and `<Foot … />` at the
   bottom; end the file with `window.<Name> = <Name>;`.
2. **Add `'cd-<name>'` to `ENTRIES`** in `build.mjs`.
3. **Add `<script src="build/cd-<name>.js"></script>`** to `_template.html` — anywhere after
   `cd-theme`, but **before `cd-app`**.
4. **Add a `ROUTES` entry** in `cd-app.jsx`, with a unique title and description.

Then: optionally add a `CD_NAV` entry in `cd-theme.jsx`,
rebuild, and commit the `.jsx`, `build/*.js`, generated HTML and sitemap together.

## Known-weak points (stated plainly)

| Weakness | Status |
|---|---|
| ~~React loaded from unpkg CDN with no SRI.~~ | **Closed 2026-09-02.** Vendored into `vendor/` and committed; verified byte-identical across unpkg and jsdelivr before landing. The site has no third-party script origin. |
| ~~No CSP on the React `index.html`.~~ | **Closed 2026-08-11**, tightened to `script-src 'self'` on 2026-09-02. |
| ~~Substring route matching.~~ | **Closed 2026-12-24** (ADR-0018). Exact path match; only the old-link redirect still uses substrings. |
| No tests, no CI, no linter anywhere in the repo. Verification is manual — see `pakfro-site-runbook`. | By design for a site this size; a real constraint on how confidently anything can change. |
| Blog has no markdown/emphasis rendering — the live post shows literal `* *`. | Open, low priority. |
| ~~Google Fonts is a second third-party request (privacy + availability).~~ | **Closed 2026-10-30.** JetBrains Mono self-hosted in `vendor/fonts/` (6 woff2 subsets + Google's `@font-face` CSS, URLs localized); CSP `style-src`/`font-src` dropped the Google origins. |

## Provenance and maintenance

Authored 2026-07-06 against `dev` @ `156e4d9`; React pinned at 18.3.1 in `_template.html`.
Re-verify:

```bash
grep -n "window\.\w* = \|Object.assign(window" *.jsx | grep -v addEventListener
```

```bash
.claude/skills/pakfro-site-runbook/scripts/check-wiring.sh   # asserts every invariant above except 5 & 6
```
