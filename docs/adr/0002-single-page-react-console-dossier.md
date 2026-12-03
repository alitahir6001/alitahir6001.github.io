---
status: accepted
date: 2026-06-02
---
# Rebuild the site as a single-page React "Console Dossier" with content in components

## Context and Problem Statement
Through April 2026 the site was a set of static HTML pages (`index.html`, `resume.html`, `projects.html`, `blog.html`, `about.html`, `demo.html`) sharing a "DW" theme rolled out in `80c546f` (2026-04-03). On 2026-06-02 `aa49293` ("replace old site with new one") replaced them with one `index.html` that mounts React components from `cd-*.jsx` files, and deleted the old pages and their stylesheets.

## Considered Options
* Keep the static multi-page HTML site (inferred: it is the site `aa49293` replaced)
* Single-page React app with page content written into the components

## Decision Outcome
Chosen option: "Single-page React app with page content written into the components". The rationale is not recorded.

Scope: each page is a `cd-*.jsx` component, and its content lives inside it as data arrays (`PROJECT_CHANNELS`, `TRAJ_ROLES`, `FIELD_NOTES`). There is no CMS, no data files, and no backend.

### Consequences
* Good, because one shared theme and chrome (`cd-theme.jsx`) replaced pages that each had their own stylesheet.
* Good, because a content change is a one-file edit with no content pipeline to maintain.
* Bad, because every copy change needs a code edit and a rebuild ([ADR-0007](0007-precompile-jsx-with-esbuild-per-file.md)).
* Bad, because the site depends on JavaScript to render at all, which costs discoverability (see the `pakfro-site-research-frontier` skill).

## More Information
Evidence: `aa49293` (file list: old pages and `styles/*.css` deleted, `cd-*.jsx` added), `80c546f`; `.claude/skills/console-dossier-content-reference/` (where content lives). How the components share state: [ADR-0003](0003-window-globals-and-ordered-script-tags.md).
