---
status: accepted
date: 2026-06-02
---
# Reveal content on scroll with position math, not IntersectionObserver

## Context and Problem Statement
Sections fade in as they scroll into view. The site is also viewed inside sandboxed preview iframes, where IntersectionObserver proved unreliable (`cd-theme.jsx:17-19`).

## Considered Options
* IntersectionObserver
* A rect-based check on load, scroll and resize

## Decision Outcome
Chosen option: "A rect-based check on load, scroll and resize", because IntersectionObserver "is unreliable inside sandboxed preview iframes" (`cd-theme.jsx:18`).

`useReveal` compares each `[data-reveal]` element's bounding rect to the viewport and only ever adds `.is-in`. Revealed content never hides again.

### Consequences
* Good, because reveals behave the same in previews and on the live site.
* Good, because content can't flicker out once shown.
* Bad, because it runs on every scroll and resize event, where an observer would cost nothing until something crosses the edge.

## More Information
Evidence: `cd-theme.jsx:17-19` (`useReveal`); `CLAUDE.md` gotcha 6.
