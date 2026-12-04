---
status: accepted
date: 2026-10-30
---
# Self-host JetBrains Mono so the site loads nothing from third-party origins

## Context and Problem Statement
After React was vendored ([ADR-0014](0014-vendor-react-script-src-self.md)), Google Fonts was the only third-party origin left (`.ai/history.md`, 2026-09-04), so the CSP still allowed `fonts.googleapis.com` and `fonts.gstatic.com`.

## Considered Options
* Keep loading JetBrains Mono from Google Fonts
* Self-host the font files

## Decision Outcome
Chosen option: "Self-host the font files", removing the last third-party origin (`6984d8b`, "security: no third-party origins remain").

The six JetBrains Mono subsets and their `@font-face` CSS live in `vendor/fonts/` (`81c515f` to `395b343`). `index.html` loads them and the CSP is `font-src 'self'` (`da63048`).

### Consequences
* Good, because the site makes no requests to other origins, and visitors' IPs go to no font CDN.
* Bad, because font updates are manual, like React's.

## More Information
Evidence: `81c515f`, `be3115a`, `538d441`, `96a1fe9`, `49c72c2`, `9803c27`, `395b343`, `da63048`, `6984d8b`; `vendor/fonts/fonts.css`; `SECURITY.md`; `.claude/skills/pakfro-site-research-frontier/SKILL.md` (`35bf63e` closes the Google Fonts item).
