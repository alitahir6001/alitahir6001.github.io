---
name: console-dossier-content-reference
description: How to write and source content for the pakfro.dev Console Dossier site — where each page's text actually lives, the exact data-array shapes (PROJECT_CHANNELS, TRAJ_ROLES, TRAJ_SKILLS, FIELD_NOTES), how to add a blog post or project card, the design vocabulary, and how to source a claim so it is defensible. Use when editing page copy, adding a project or field note, updating the résumé/trajectory, or checking whether a claim is real.
---

# Console Dossier — content reference

The domain here is not React. It is **an honest portfolio dressed as a retro
console dossier**. This skill covers where content lives, its exact shapes, the house
voice, and the sourcing bar. Everything here assumes you have read
`pakfro-site-change-control` — the honesty rule and the Pocket Professor claims gate are
gates, not suggestions.

**Not this skill?** Build commands and debugging → `pakfro-site-runbook`. Load order,
globals, routing internals → `pakfro-site-architecture-contract`.

## Vocabulary (defined once)

| Term | Meaning here |
|---|---|
| **Console Dossier** | The site's design language: a dimly-lit lounge readout / declassified file. Monospace (JetBrains Mono), uppercase micro-labels, section bands (`§ 01`), station names in the status bar, `▶` and `→` glyphs. |
| **OXBLOOD** | The single locked palette, defined in `cd-theme.jsx` as `OXBLOOD.vars` (CSS custom properties like `--paper`, `--accent-ink`, `--rule`). There is no theme switcher. |
| **Channel** | A project card on `/projects/`, numbered from `CH-01`. The home page numbers its page rows the same way. |
| **Field Note** | A blog post. `/field-notes/`, with an in-app reader at `/field-notes/<slug>/`. Hidden while `SHOW_FIELD_NOTES` is false (`cd-theme.jsx`, ADR-0012). |
| **Station** | The label in the status bar identifying the current page (`GROUND STATION`, `CHANNEL DIRECTORY`, `SERVICE RECORD`, `OPEN CHANNEL`). |
| **Tweaks panel** | A local-only design tool (spacing / glow / rule weight). Hidden on the live site. Not content. |

## Where every page's content lives

There is no CMS, no data files, no markdown pipeline. **Content is hardcoded inside the
component that renders it.**

| Route | File | Content shape |
|---|---|---|
| `/` | `cd-home.jsx` | `HOME_CHANNELS` array (one row per page) + an inline JSX opening (what I build, proof, contact link) |
| `/projects/` | `cd-projects.jsx` | `PROJECT_CHANNELS` array |
| `/field-notes/`, `/field-notes/<slug>/` | `cd-fieldnotes.jsx` | `FIELD_NOTES` array |
| `/trajectory/` | `cd-trajectory.jsx` | `TRAJ_ROLES` + `TRAJ_SKILLS` arrays |
| `/pocket-professor/` | `cd-detail.jsx` | Inline JSX. Live copy; PP claims have their own row in the sourcing table below. |
| `/about/` | `cd-about.jsx` | Inline JSX + two `images/` figures |
| `/contact/` | `cd-contact.jsx` | Inline JSX prose |
| Page titles, search descriptions | `cd-app.jsx` → `ROUTES` | `{ path, Page, title, description }` — titles and descriptions must be unique, and sourced like any other copy |
| Structured data about Ali | `prerender.mjs` → `PERSON` | schema.org Person; only facts the site already states |
| Nav labels | `cd-theme.jsx` → `CD_NAV` | `{ key, label, href }` |

## Data-array shapes (verified 2026-12-22)

### `PROJECT_CHANNELS` — `cd-projects.jsx`

```js
{
  id: 'CH-01', of: '· learning platform · pilot', title: 'Pocket Professor',
  body: 'A few sentences. Concrete about what it does.',
  stack: ['node · fastify · ts', 'react · vite · tailwind'],  // rendered ' · '-joined
  badge: 'PILOT',             // in use: PILOT | ACTIVE | SHIPPED | ARCHIVE
  badgeCls: 'warn',           // optional: '' | 'warn' (accent) | 'live' (filled)
  href: '/pocket-professor/', // optional — internal route, renders "▶ Open file →"
  live: 'https://learn.pakfro.dev', // optional — renders "▶ Pilot →"
  repo: 'https://github.com/alitahir6001/<repo>', // optional, public repos only — "▶ Source →"
  art: null,                  // null = "—" placeholder; a URL string renders an <img>
  alt: 'What the image shows', // set it whenever art is set; falls back to title
  shot: 'top',                // optional: 'top' | 'center' — screenshot fills the frame, anchored there
}
```

Rendered as a two-column card grid (`.cd-ch-grid`), collapsing to one column on mobile. An
odd number of cards leaves the last one alone on its row — check it looks right. The header count
(`{PROJECT_CHANNELS.length} routed`) updates itself.

### `TRAJ_ROLES` — `cd-trajectory.jsx`

```js
{
  when: '2025 — NOW', co: 'IDEA', meta: 'Systems Developer II',
  title: 'Systems Developer II — Data Whispers team',
  sum: 'One-paragraph summary of the role and its context.',
  bullets: [
    ['Plain text, ', 'emphasized fragment', ' more plain text.'],
  ],
}
```

**Bullets are alternating-emphasis arrays**, not strings. The `span()` helper wraps
every odd-indexed element in `<span className="m">` (emphasis). A one-element array is
fine — it renders as plain text. Order is most-recent-first; there is no sort.

### `TRAJ_SKILLS` — `cd-trajectory.jsx`

```js
{ k: 'Cloud & DevOps', v: 'GitHub Actions · AWS (ECS, EC2, …) · Docker · Terraform · Jenkins · TeamCity' }
```

Convention: ` · ` separators, and hedge honestly in-line — a real entry says
`PostgreSQL (working knowledge)`.

### `FIELD_NOTES` — `cd-fieldnotes.jsx`

```js
{
  slug: 'old-is-gold',          // required for live posts; the URL is /field-notes/<slug>/
  title: 'Old is Gold',
  status: 'live',               // 'live' → reader + PUBLISHED badge; 'draft' → listed only
  topic: 'tech · nostalgia',
  date: '2026.06',
  body: [ 'paragraph one…', 'paragraph two…' ],   // required when live
}
```

**To add a post:** put the object at the **top** of the array (newest first). The list
blurb is auto-derived from the first ~2 sentences of `body[0]` — do not write a `dek`
for live posts (`dek` is only a fallback for bodyless drafts). Each string is one
`<p>`. There is **no markdown rendering** — the live post contains literal `* *`
characters because emphasis isn't parsed. Adding markdown support is an open item.

## The sourcing bar — how a claim becomes publishable

Every factual claim needs a source before it ships:

| Claim type | Acceptable source |
|---|---|
| Job title, dates, employer, role bullets | The résumé canon: read `job-apply/data/resumes/README.md` (another repo) for which file is current. There is no résumé in this repo. If résumé and repo disagree, **ask Ali which is public** — this already happened with PP's v1 date (résumé says 2024, first commit is 2025-03). |
| A project's stack, behavior, or status | The actual repo, read via `gh`. Pocket Professor lives in **other repos** (`pock_prof_playground` = current; also `pocket_professor`). Never infer a stack from the site's own older copy — that is how the Python/FastAPI error survived. |
| Pocket Professor version history | `docs/pocket-professor-version-history.md` (v0.01 2025-03 → v0.05 → V2 pivot 2026-02 → live pilot 2026-11-14). |
| Metrics and numbers (`90%`, `80,000+`, `560+ branches`, `14 APIs`) | Ali confirmed, or the résumé. Never estimate, never round up, never invent. |
| **Current PP behavior** | `pock_prof_playground`'s `.ai/handoff.md`, then its code. Say what runs, and what is built but not wired; don't write it from assumptions. ⛔ Outcome claims (that it helps anyone learn or finish) stay blocked until PP's n=3 test has a result. |

If you cannot source it: leave it out, or ask. "Plausible" is the failure mode, not the
goal.

## House voice

- First person, plain, slightly wry. Real sentences, not marketing.
- **Honest hedging is a feature.** The site says "invite-only pilot, with me as the first
  user", "(working knowledge)", "not yet verified on real hardware". Keep those hedges — do not upgrade them.
- Console vocabulary in chrome and labels, plain English in body copy. Don't jargon-up
  the prose; a previous pass explicitly *de*-jargoned the blog copy.
- No compensation talk on `/contact/` (deliberate).
- Field Notes posts keep Ali's voice verbatim — fix typos only. "Old is Gold" is
  colloquial on purpose.
- Footer "ACK" stamps (`DIR · 05`, `LOG · 02`) are decorative and intentional; leave them.

## Consistency traps

- **Pocket Professor is described in four places** — the CH-01 card (`cd-projects.jsx`), the
  detail page (`cd-detail.jsx`), About §03 (`cd-about.jsx`), and home
  (`cd-home.jsx`: the opening and the Projects blurb). The first three name the same audience ("motivated autodidacts who want to
  change careers"). When PP changes, check all four in one pass.
- The site has no résumé download (removed 2026-08-11, ADR-0013). Don't link one.
- A project card's `art` field needs a real image added to `images/` first; without one it
  stays `null`. PP's FIG.01 to FIG.03 (`SAMPLE_SHOTS`, `cd-detail.jsx`) are a sample
  session from a local run with the app's bundled example lesson; keep the note that says so
  unless they are replaced with a real AI-written session. FIG.04 is a dated live-pilot screenshot, so its caption
  date changes with the image.

## Provenance and maintenance

Authored 2026-07-06; shapes, sources and Pocket Professor status re-checked 2026-12-22 against
`main` @ `c09ca05`. Re-verify shapes:

```bash
grep -n "^const HOME_CHANNELS\|^const PROJECT_CHANNELS\|^const TRAJ_ROLES\|^const TRAJ_SKILLS\|^const FIELD_NOTES\|^const CD_NAV" cd-*.jsx
```

```bash
gh repo list alitahir6001 --limit 50   # confirm the real project repos before citing a stack
```
