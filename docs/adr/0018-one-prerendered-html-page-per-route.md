---
status: accepted
date: 2026-12-24
---
# Give each page its own URL and prerender it to a committed HTML file

## Context and Problem Statement
With hash routes ([ADR-0004](0004-hash-routing-by-substring-match.md)) search engines and link previews saw one page, `/`, whose HTML had no text in it. A hiring portfolio needs each page to be findable. The host still serves files as committed and cannot rewrite paths ([ADR-0001](0001-host-on-github-pages-at-pakfro-dev.md)).

## Considered Options
* Keep hash routes, with only the root indexable
* Path routes in the browser plus a `404.html` redirect trick
* Path routes, with the build writing one real HTML file per page

## Decision Outcome
Chosen option: "Path routes, with the build writing one real HTML file per page", because every URL is then a file GitHub Pages can serve, with that page's text, title, description and structured data in it.

`ROUTES` in `cd-app.jsx` is the one list of pages. `npm run build` compiles the `.jsx` files, then `prerender.mjs` renders each route into `_template.html` and writes `index.html`, `<page>/index.html` and `sitemap.xml`. In the browser, React renders over that HTML. Moving between pages is an ordinary page load. Old `#/page` links are redirected to the new URL.

### Consequences
* Good, because each page can be indexed and previewed on its own, and its text shows with JavaScript off.
* Good, because route matching is exact, so one route name can no longer shadow another. Only the old-link redirect still matches by substring.
* Bad, because generated HTML is committed too, so a content edit without a build leaves both the script and the page stale.
* Bad, because the site must be served over HTTP from the domain root: asset paths are absolute, and opening `index.html` as a file no longer works.
* Bad, because `react` and `react-dom` are now build-time dependencies whose version must match the copies in `vendor/`.

## More Information
Supersedes [ADR-0004](0004-hash-routing-by-substring-match.md). Evidence: `prerender.mjs`; `_template.html`; `ROUTES` in `cd-app.jsx`.
