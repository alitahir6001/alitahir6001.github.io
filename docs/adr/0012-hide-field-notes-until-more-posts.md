---
status: accepted
date: 2026-08-11
---
# Hide Field Notes behind a flag until there is more than one post

## Context and Problem Statement
Field Notes (`cd-fieldnotes.jsx`) is a blog list and reader. At launch it held a single post. The question was whether to show a section with one entry.

## Considered Options
* Hide Field Notes behind `SHOW_FIELD_NOTES` until there's more than one post
* (alternatives not recorded)

## Decision Outcome
Chosen option: "Hide Field Notes behind `SHOW_FIELD_NOTES` until there's more than one post" (`5e9c032`, whose subject states the condition).

`SHOW_FIELD_NOTES = false` (`cd-theme.jsx:371`) removes the route (`cd-app.jsx:41`), the nav entry (`cd-theme.jsx:376`) and the home row (`cd-home.jsx:14`). The page and its post stay in the code.

### Consequences
* Good, because visitors don't land on a one-post blog.
* Good, because turning it back on is one flag.
* Bad, because the hidden page still ships to every visitor and needs upkeep as the site changes.

## More Information
Evidence: `5e9c032`; `cd-theme.jsx:371`, `cd-app.jsx:41`, `cd-home.jsx:14`.
