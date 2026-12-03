---
status: accepted
date: 2026-06-02
---
# Share components through window globals loaded by ordered script tags

## Context and Problem Statement
The React rewrite ([ADR-0002](0002-single-page-react-console-dossier.md)) split the site into about ten `cd-*.jsx` files that need each other's components and theme. They had to be wired together on a static host with no build server ([ADR-0001](0001-host-on-github-pages-at-pakfro-dev.md)).

## Considered Options
* `window.*` globals with a fixed `<script>` order in `index.html`
* ES modules with `import`/`export` behind a bundler (Vite, "Option C" in `PRODUCTION-BUILD.md`)

## Decision Outcome
Chosen option: "`window.*` globals with a fixed `<script>` order in `index.html`", because it needs no bundler or module system on a host that serves files as committed. A Vite migration is kept as a deliberate, separate decision, worth it only "when hand-managed load order becomes a real source of bugs" (`PRODUCTION-BUILD.md`).

Each file ends with `window.X = X`. `tweaks-panel` and `cd-theme` load first, the page files next, and `cd-app` (the shell and router) last.

### Consequences
* Good, because each compiled file stays small and readable, and no bundler is needed.
* Bad, because load order is load-bearing: reordering scripts or forgetting `window.X = X` throws `X is not defined` at runtime.
* Bad, because it rules out bundling: `--bundle` would wrap each file in its own scope and break the globals ([ADR-0007](0007-precompile-jsx-with-esbuild-per-file.md)).

## More Information
Evidence: `aa49293`; `index.html` script list; `.claude/skills/pakfro-site-architecture-contract/SKILL.md` (Invariants 1 and 2); `PRODUCTION-BUILD.md` ("Option C"); `CLAUDE.md` gotcha 2.
