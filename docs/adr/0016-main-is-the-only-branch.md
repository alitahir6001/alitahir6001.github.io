---
status: accepted
date: 2026-11-08
---
# Work directly on main; close the dev branch

## Context and Problem Statement
After launch, changes went to `dev` and reached `main` by pull request (PRs #6 to #17; [ADR-0008](0008-splash-on-main-site-on-dev.md)). With the splash long retired, `dev` was a second branch to keep in sync with no unfinished work to hide.

## Considered Options
* Keep the `dev` → `main` pull request flow
* Work on `main` only

## Decision Outcome
Chosen option: "Work on `main` only", the owner's call on 2026-11-08 (`CLAUDE.md` gotcha 3). `dev` was deleted locally and on GitHub the same day. The rationale beyond that is not recorded.

The staging rule from [ADR-0010](0010-agent-stages-owner-commits.md) is unchanged: agents stage, the owner commits to `main`.

### Consequences
* Good, because there is one branch, so nothing is waiting in an unmerged branch.
* Bad, because every push to `main` deploys straight to the live site, with no pull request between.

## More Information
Evidence: `CLAUDE.md` gotcha 3 (local); `73eab57` (runbook drops the `dev` checkout); last `dev` merge PR #17 (`9924dca`). Supersedes [ADR-0008](0008-splash-on-main-site-on-dev.md).
