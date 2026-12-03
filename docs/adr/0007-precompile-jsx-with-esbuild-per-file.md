---
status: accepted
date: 2026-06-03
---
# Precompile JSX with esbuild per file, unbundled, and commit the output

## Context and Problem Statement
The rewrite first ran with React's development build and Babel Standalone transpiling JSX in the browser on every page load (the original `PRODUCTION-BUILD.md`, added in `aa49293`), which it called "convenient but slow and heavy". GitHub Pages has no build step ([ADR-0001](0001-host-on-github-pages-at-pakfro-dev.md)), and the files share globals, not modules ([ADR-0003](0003-window-globals-and-ordered-script-tags.md)).

## Considered Options
* Keep Babel Standalone in the browser
* Babel CLI ahead of time ("Option A")
* esbuild ahead of time ("Option B")
* Migrate to Vite ("Option C")

## Decision Outcome
Chosen option: "esbuild ahead of time ("Option B")", because one command transpiles and minifies (original `PRODUCTION-BUILD.md`, "transpile **and** minify, one command"), with no runtime transpiling.

`build.mjs` (`105e579`) compiles each `cd-*.jsx` to its own `build/cd-*.js`, with no `--bundle`, so the `window.*` globals keep working. `build/*.js` is committed, since Pages serves only what is in the repo. Vite stays deferred until load order itself becomes the source of bugs (`PRODUCTION-BUILD.md`, "Option C").

### Consequences
* Good, because no JSX is transpiled in the browser any more.
* Good, because esbuild's output is deterministic, so hashing `build/*.js`, rebuilding and hashing again proves the served files match the reviewed source (`CLAUDE.md` gotcha 17).
* Bad, because a `.jsx` edit committed without a rebuild ships stale JS. A check script guards this (`.claude/skills/pakfro-site-runbook/scripts/check-build-fresh.sh`).
* Bad, because every change commits generated files next to their source.

## More Information
Evidence: `PRODUCTION-BUILD.md` (current, and first version in `aa49293`), `build.mjs` (`105e579`), `package.json` scripts; `CLAUDE.md` gotchas 1, 2, 17.
