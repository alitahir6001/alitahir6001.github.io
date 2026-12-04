---
status: accepted
date: 2026-08-11
---
# AI agents stage changes; the owner commits and pushes

## Context and Problem Statement
The site is built with AI coding agents. Until launch, the documented release was an agent-run `reset --hard dev` plus a force-push to `main` (`CLAUDE.md` gotcha 3, "RETIRED"). The site launched on 2026-08-11 by merging `dev` into `main` through PR #6 (`1a7c81b`), and afterwards the docs still told agents to force-push (`.ai/history.md`, 2026-08-11).

## Considered Options
* Agent commits and pushes, including the force-push launch
* Agent stages only; the owner reviews the staged diff and commits and pushes

## Decision Outcome
Chosen option: "Agent stages only; the owner reviews the staged diff and commits and pushes", set by the owner after PR #6 (`.ai/history.md`, 2026-08-11).

An agent edits, runs `npm run build`, runs `git add`, and stops. No commit, push, force-push, `reset --hard` or `tag -f`, unless the owner explicitly asks for that commit, push, or pull request (`CLAUDE.md` gotcha 3).

### Consequences
* Good, because every change to a public hiring portfolio passes the owner's review before it goes live.
* Good, because the destructive force-push launch path is gone.
* Bad, because every change waits on a manual commit step.

## More Information
Evidence: `1a7c81b` (PR #6); `CLAUDE.md` gotcha 3; `.ai/history.md` (local); the `pakfro-site-change-control` skill (local). Related: [ADR-0016](0016-main-is-the-only-branch.md).
