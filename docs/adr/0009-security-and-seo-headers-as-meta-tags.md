---
status: accepted
date: 2026-08-10
---
# Deliver security and SEO headers as meta tags in index.html

## Context and Problem Statement
Before launch the site needed a Content Security Policy, a referrer policy, a Permissions-Policy, and SEO and social tags. GitHub Pages does not allow custom HTTP response headers ([ADR-0001](0001-host-on-github-pages-at-pakfro-dev.md)).

## Considered Options
* HTTP response headers
* `<meta>` tags in `index.html`

## Decision Outcome
Chosen option: "`<meta>` tags in `index.html`", because HTTP headers cannot be set on GitHub Pages at all (`SECURITY.md`). Added on `dev` in `7824b97` and launched with the site on 2026-08-11.

`index.html` now carries the CSP, referrer policy, Permissions-Policy, `robots`, description, canonical link, Open Graph and Twitter tags. `style-src` keeps `'unsafe-inline'` because `cd-theme.jsx` injects a `<style>` block.

### Consequences
* Good, because the policies apply with no change of host.
* Bad, because headers that only work over HTTP (`Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`) can't be set, and `frame-ancestors` is ignored inside a `<meta>` CSP (`SECURITY.md`).
* Bad, because the only full fix is moving to a host that allows headers.

## More Information
Evidence: `7824b97`; `index.html` head; `SECURITY.md`; `CLAUDE.md` gotcha 8. Later tightened by [ADR-0014](0014-vendor-react-script-src-self.md) and [ADR-0015](0015-self-host-fonts-no-third-party-origins.md).
