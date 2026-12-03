---
status: accepted
date: 2026-06-02
---
# Lock the theme to OXBLOOD and hide the Tweaks panel from visitors

## Context and Problem Statement
The rewrite ([ADR-0002](0002-single-page-react-console-dossier.md)) shipped with a Tweaks panel (`tweaks-panel.jsx`) for adjusting the look in the browser, and a theme module built around one palette. The question was whether visitors should get theme controls or one fixed design.

## Considered Options
* One fixed OXBLOOD palette, with the Tweaks panel hidden from visitors
* (alternatives not recorded)

## Decision Outcome
Chosen option: "One fixed OXBLOOD palette, with the Tweaks panel hidden from visitors". The rationale is not recorded.

The theme header says "Locked to OXBLOOD" (`cd-theme.jsx:2`, since `aa49293`). The panel renders only when `SHOW_TWEAKS` is true (`cd-app.jsx:14`, `:53`), a gate added in `eb5ca67` (2026-06-09).

### Consequences
* Good, because every visitor sees the same design, and the palette lives in one place (`OXBLOOD` in `cd-theme.jsx`).
* Bad, because the Tweaks code still ships to every visitor, unused.
* Bad, because changing the look means editing the palette in code; there is no theme to pick at runtime.

## More Information
Evidence: `aa49293`, `eb5ca67`; `cd-theme.jsx:2`, `cd-app.jsx:14`.
