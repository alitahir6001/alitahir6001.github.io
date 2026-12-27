---
status: superseded by ADR-0018
date: 2026-06-02
---
# Route with the URL hash, matched by substring, without a router library

## Context and Problem Statement
The single-page site ([ADR-0002](0002-single-page-react-console-dossier.md)) needs several pages on one static host ([ADR-0001](0001-host-on-github-pages-at-pakfro-dev.md)), which serves files as committed and cannot rewrite unknown paths back to `index.html`.

## Considered Options
* Hash routes (`#/projects`), matched in the shell with no router library
* Path routes (`/projects`), which need real routing plus server rewrites (`CLAUDE.md` gotcha 4)

## Decision Outcome
Chosen option: "Hash routes (`#/projects`), matched in the shell with no router library", because a static host can serve every hash route from the one `index.html`.

`cd-app.jsx` reads `location.hash`, listens for `hashchange`, and picks the page with `route.indexOf(...)` checks in a fixed order (`cd-app.jsx:26-44`). Internal links use `#/route`.

### Consequences
* Good, because it works on GitHub Pages with no server config, 404 page trick, or extra dependency.
* Bad, because substring matching depends on check order: a new route whose name contains an earlier one's will be shadowed.
* Bad, because search engines and link previews see only `/`, so individual pages can't be indexed or previewed on their own (open problem in the `pakfro-site-research-frontier` skill).

## More Information
Evidence: `cd-app.jsx:26-44`; `.claude/skills/pakfro-site-architecture-contract/SKILL.md`; `CLAUDE.md` gotcha 4.
