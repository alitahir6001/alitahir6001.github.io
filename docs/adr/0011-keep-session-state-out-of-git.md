---
status: accepted
date: 2026-08-11
---
# Keep agent session state and private instructions out of git

## Context and Problem Statement
Agent session state (`.ai/`), the agent instructions file (`CLAUDE.md`), the change-control skill, and the old `TODO.md` were tracked in this public repository. On 2026-08-11, `409a5d7` ("remove session files from repo") deleted them from git, and `.gitignore` now lists them (`.gitignore:7-10`).

## Considered Options
* Keep them tracked (inferred: the state before `409a5d7`)
* Keep them local and gitignored

## Decision Outcome
Chosen option: "Keep them local and gitignored". The rationale is not recorded; keeping working notes out of a public repository is the likely reason (inferred).

### Consequences
* Good, because working notes and agent instructions don't publish with the site.
* Bad, because editing them leaves no git diff, so real doc work looks like nothing happened (`CLAUDE.md` gotcha 16), and the untracked `TODO.md` drifted into contradicting `.ai/` for five months.
* Bad, because commits up to `409a5d7` still contain these files. Checking out such a commit overwrites the ignored copies, and moving off it deletes them. That wiped them on 2026-11-08 (`CLAUDE.md` gotcha 18).

## More Information
Evidence: `409a5d7`, `.gitignore:7-10`; `CLAUDE.md` gotchas 16 and 18 (local). This index and the ADRs it lists are the committed record of decisions.
