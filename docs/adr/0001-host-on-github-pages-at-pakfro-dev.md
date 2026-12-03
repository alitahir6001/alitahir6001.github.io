---
status: accepted
date: 2025-06-03
---
# Host the site on GitHub Pages at the custom domain pakfro.dev

## Context and Problem Statement
The site started as a static résumé page in the `alitahir6001.github.io` repository (`ab23f05`, 2025-05-29). It needed a public address. On 2025-06-03 a `CNAME` file was added, deleted, and added again (`3fbd7d8`, `900f929`, `fdc548b`), pointing the GitHub Pages site at `pakfro.dev`.

## Considered Options
* GitHub Pages with a `CNAME` for pakfro.dev
* (alternatives not recorded)

## Decision Outcome
Chosen option: "GitHub Pages with a `CNAME` for pakfro.dev". The rationale is not recorded.

### Consequences
* Good, because hosting is free and deploys on every push to the published branch, with no server to run.
* Bad, because Pages serves files as committed, with no build step, so compiled output has to be committed ([ADR-0007](0007-precompile-jsx-with-esbuild-per-file.md)).
* Bad, because Pages allows no custom HTTP response headers, so security headers can only go in `<meta>` tags ([ADR-0009](0009-security-and-seo-headers-as-meta-tags.md)).
* Bad, because Pages has no server-side rewrites, which rules out path-based client routing ([ADR-0004](0004-hash-routing-by-substring-match.md)).

## More Information
Evidence: `3fbd7d8`, `900f929`, `fdc548b`; `CNAME`; `SECURITY.md` (Pages header constraint).
