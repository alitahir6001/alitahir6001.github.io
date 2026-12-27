---
name: pakfro-site-research-frontier
description: Open problems where pakfro.dev could advance past its current state — click analytics without a backend or trackers, markdown rendering with no bundler, a live Pocket Professor demo from a static host, and when a Vite migration is actually justified. Use when planning what to build next, evaluating a feature idea, or asking "what's missing / what should I work on".
---

# pakfro-site research frontier

Open problems worth solving on this site, each with why the current approach falls short,
what asset this project already has, the first three concrete steps **in this repo**, and
a falsifiable milestone. Everything here is a **candidate**, not a decision — nothing in
this file authorizes a change. Route every one of these through
`pakfro-site-change-control`, and none of it outranks the Active task section of
`.ai/handoff.md`, which is the live priority list.

Ranked by leverage on the site's purpose: showing Ali's work.

---

## F1 — One indexable page — ✅ BUILT 2026-12-24 (ADR-0018)

The build now writes one real HTML file per page with its text, title, description and JSON-LD,
and lists each in `sitemap.xml`. How it works: architecture contract, Invariant 4.

**Still to confirm, after it is live:** `site:pakfro.dev` returns more than one URL in Google.
Submitting the sitemap in Google Search Console speeds that up and needs Ali's account.

---

## F2 — Click analytics on a static site without becoming a tracker

**Why the current approach falls short.** There is no analytics at all, so Ali has no
signal about which projects or posts anyone actually reads. Ali's own backlog entry
proposes a "linktree" page driven by `links.json` with click-through tracking. But the
site is a zero-backend static host: there is nothing to receive an event. The naive fix
(Google Analytics) contradicts the site's whole posture — no cookie banner exists, the
CSP is deliberately strict, and Ali's writing is explicitly anti-surveillance
("I never needed an internet connection, let alone a paid subscription").

**The asset.** A CSP-strict, dependency-light site and a real page load per navigation, which
any page-view counter picks up.

**First three steps.**
1. Decide the privacy bar with Ali first: cookieless and no consent banner, or nothing.
   That single decision eliminates most of the option space.
2. Evaluate exactly two cookieless candidates (Plausible, self-hosted or paid, vs.
   GoatCounter) on: one script tag, no cookies, CSP-compatible.
3. Build the linktree page as a normal route first (`cd-links.jsx` + `links.json`,
   following the three-touch recipe in `pakfro-site-architecture-contract`), with
   analytics as a separable second commit — so the page ships even if the analytics
   question stalls.

**You have a result when:** navigating `/` → `/projects/` → `/trajectory/`
in one session produces three distinct route events in the dashboard, with no cookie set
(verifiable in devtools → Application → Cookies).

---

## F3 — Removing the unpkg dependency — ✅ SOLVED 2026-09-02 (fonts closed 2026-10-30)

**What was done.** React and ReactDOM 18.3.1 were downloaded into a new committed `vendor/`
directory and the two `<script>` tags repointed at them. The CSP went from
`script-src 'self' https://unpkg.com` to `script-src 'self'`, so the site now has **no
third-party script origin at all** — SRI became unnecessary rather than being added.
Provenance was checked before landing: both files are byte-identical (sha384) between unpkg
and jsdelivr, and the version string reads `18.3.1`. Upgrade procedure lives in the runbook
skill's config table.

`build/` was deliberately *not* used as the destination — it is esbuild's output directory,
and mixing vendored input into it invites a future `--bundle` or clean step to eat it.

**Google Fonts closed 2026-10-30.** JetBrains Mono's six woff2 subsets (66 KB) and Google's
own `@font-face` CSS (URLs localized) now live in `vendor/fonts/`; the CSP's `style-src` and
`font-src` dropped both Google origins. Measured on the local preview: zero third-party resource
requests on a full load, latin subset served from `vendor/fonts/`, no CSP errors.

---

## F4 — Rich text in Field Notes without adding a bundler

**Why the current approach falls short.** `FIELD_NOTES[].body` is an array of plain
strings, each rendered as one `<p>`. There is no emphasis, no links, no images, no
headings — the "Old is Gold" post contains literal `* *` characters where emphasis was
intended. (Field Notes is hidden for now, ADR-0012.) Meanwhile Ali has a pending task to add period-tech images
(Winamp, Zune, ZSNES…) inline, which the current shape simply cannot express. Adding a
markdown library is blocked by the no-bundler rule: there are no imports, only globals.

**The asset.** The content shape is already an array, so it can absorb richer element
types without changing any consumer but the renderer.

**First three steps.**
1. Choose between two designs and check with Ali: (a) a ~30-line inline renderer for a
   deliberately tiny subset — `*emphasis*`, links, and a figure element — or (b) extend
   `body` to accept objects (`{ type: 'figure', src, caption }`) alongside strings.
   Option (b) needs no parser and directly unblocks the images task.
2. Implement in `cd-fieldnotes.jsx` only. Keep `excerpt()` working — it reads
   `body[0]` and must still receive a string, or the list blurb breaks.
3. Convert "Old is Gold" to the new shape, removing the literal `* *`.

**You have a result when:** the post renders at least one emphasized phrase and one
captioned image, the list blurb at `/field-notes/` is unchanged, and no new runtime
dependency appears in `index.html`.

**Fenced off:** pulling in `marked`/`markdown-it` via a CDN script tag. It re-introduces
the exact third-party-script risk F3 exists to remove, for a nine-paragraph blog.

---

## F5 — A live Pocket Professor demo from a static host

**Why the current approach falls short.** PP v2 is live at `learn.pakfro.dev`, but as an
invite-only pilot, so a reader without an invite gets the site's description, a screenshot
sample session (FIG.01 to FIG.03) and one live-pilot screenshot (FIG.04). A portfolio's
strongest asset is something a reader
can *use*. PP is a Node/Fastify/Postgres app in a different repo; a static site cannot
host it, and calling an LLM API from client-side JavaScript would expose a key.

**The asset.** PP v2 already runs hosted (Railway), and every agent response is
schema-validated, so real output has a known shape a static page can render.

**First three steps.** PP content is no longer parked, but outcome claims stay blocked ⛔
until PP's n=3 test has a result (see `console-dossier-content-reference`).
1. ✅ Done: FIG.04 is a live-pilot screenshot, and PP's descriptions were checked in the
   2026-12-14 accuracy audit.
2. Partly done: FIG.01 to FIG.03 show one day from a local run, with the bundled example
   lesson. Still open: a real AI-written session. Ship a *recorded* artifact before a live one: a scripted walkthrough or a canned
   sample plan rendered from static JSON. Zero infrastructure, zero key exposure, most of
   the persuasive value.
3. Only then evaluate a hosted read-only endpoint (Railway) with strict rate limits.

**You have a result when:** a reader who has never heard of PP can see what it produces
without leaving the site. Ordered so step 2 achieves that alone.

---

## F6 — When a Vite migration is actually justified

**Why the current approach falls short — and mostly doesn't.** `PRODUCTION-BUILD.md`
frames Vite ("Option C") as the eventual modernization. It is deliberately *not*
adopted: the script-tag + esbuild setup is what makes the site directly Pages-servable
with committed output. The honest position is that the current setup is not yet the
bottleneck.

**Falsifiable trigger conditions.** Reopen this only when at least one is true:
- The global namespace actually collides, or the wiring scripts stop being sufficient to
  catch load-order bugs.
- The site needs a real dependency (a date library, a markdown parser, a chart library)
  that cannot responsibly come from a CDN — F4 is the likeliest trigger.
- Prerendering (F1, `prerender.mjs`) turns out to need a real bundler to be maintainable.

**You have a result when:** you can name which trigger fired, with the specific change it
blocked. Absent that, the correct action is to do nothing — a migration here costs a
rewrite of every `window.*` assignment into imports/exports across ten files, for a site
that currently ships fine.

---

## Provenance and maintenance

Authored 2026-07-06; F1 and F5 re-checked 2026-12-22 against `main` @ `c09ca05`. Verified for
this file: `index.html` carries description, canonical, OG, Twitter, robots, CSP, referrer and
permissions tags, and no JSON-LD; React
18.3.1 was vendored into `vendor/` on 2026-09-02 (was unpkg, no `integrity`); `sitemap.xml` lists
the root URL only; `FIELD_NOTES` bodies are plain strings. The linktree/analytics idea is
Ali's own, from `.ai/backlog.md`.

```bash
grep -oE "<meta[^>]*>" index.html; grep -c "ld+json" index.html
```

```bash
grep -n "integrity\|unpkg\|fonts.g" index.html
```

```bash
sed -n '/^## Active task/,/^## Open threads/p' .ai/handoff.md   # live priorities always outrank this file
```
