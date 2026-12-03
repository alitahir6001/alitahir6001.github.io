---
status: superseded by ADR-0016
date: 2026-06-03
---
# Serve an under-construction splash from main while the site is built on dev

## Context and Problem Statement
The rewrite ([ADR-0002](0002-single-page-react-console-dossier.md)) landed on `main`, which GitHub Pages publishes, while its content still held placeholder and unverified claims. The site needed somewhere to be built without being public.

## Considered Options
* `main` reduced to an under-construction splash, with the full site on a `dev` branch
* (alternatives not recorded)

## Decision Outcome
Chosen option: "`main` reduced to an under-construction splash, with the full site on a `dev` branch" (`764493d`, "Reduce main to under-construction splash; move site to dev branch"). The rationale beyond the commit message is not recorded.

The splash was retired at launch on 2026-08-11, when `dev` was merged into `main` by PR #6 (`1a7c81b`). After that, `dev` stayed as the working branch, merged to `main` by pull request (PRs #6 to #17).

### Consequences
* Good, because unfinished content never reached the live domain before launch.
* Bad, because work on `dev` and the live `main` could drift apart, and launching needed a separate merge step.

## More Information
Evidence: `764493d`, `1a7c81b`; merge history PRs #6 to #17. Superseded by [ADR-0016](0016-main-is-the-only-branch.md).
