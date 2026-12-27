# Architecture Decision Records

Decisions that shape pakfro.dev, one file each, in MADR 4.0.0 format. Read this index first. Never rewrite an accepted decision: write a new ADR and mark the old one `superseded by ADR-NNNN`.

ADRs 0001 to 0016 were backfilled on 2026-12-02 from git history and project notes. Each is dated when the evidence shows the decision was made. Where a source does not record why, the ADR says so.

Some evidence cites `CLAUDE.md` gotchas or `.ai/` notes. Those files are local and gitignored ([ADR-0011](0011-keep-session-state-out-of-git.md)), so readers of the public repository can follow only the commit, file and skill references.

- [0001](0001-host-on-github-pages-at-pakfro-dev.md) - Host the site on GitHub Pages at the custom domain pakfro.dev - accepted - 2025-06-03
- [0002](0002-single-page-react-console-dossier.md) - Rebuild the site as a single-page React "Console Dossier" with content in components - accepted - 2026-06-02
- [0003](0003-window-globals-and-ordered-script-tags.md) - Share components through window globals loaded by ordered script tags - accepted - 2026-06-02
- [0004](0004-hash-routing-by-substring-match.md) - Route with the URL hash, matched by substring, without a router library - superseded by ADR-0018 - 2026-06-02
- [0005](0005-reveal-on-scroll-with-rect-math.md) - Reveal content on scroll with position math, not IntersectionObserver - accepted - 2026-06-02
- [0006](0006-lock-theme-to-oxblood-gate-tweaks-panel.md) - Lock the theme to OXBLOOD and hide the Tweaks panel from visitors - accepted - 2026-06-02
- [0007](0007-precompile-jsx-with-esbuild-per-file.md) - Precompile JSX with esbuild per file, unbundled, and commit the output - accepted - 2026-06-03
- [0008](0008-splash-on-main-site-on-dev.md) - Serve an under-construction splash from main while the site is built on dev - superseded by ADR-0016 - 2026-06-03
- [0009](0009-security-and-seo-headers-as-meta-tags.md) - Deliver security and SEO headers as meta tags in index.html - accepted - 2026-08-10
- [0010](0010-agent-stages-owner-commits.md) - AI agents stage changes; the owner commits and pushes - accepted - 2026-08-11
- [0011](0011-keep-session-state-out-of-git.md) - Keep agent session state and private instructions out of git - accepted - 2026-08-11
- [0012](0012-hide-field-notes-until-more-posts.md) - Hide Field Notes behind a flag until there is more than one post - accepted - 2026-08-11
- [0013](0013-remove-resume-download.md) - Remove the downloadable résumé from the site - accepted - 2026-08-11
- [0014](0014-vendor-react-script-src-self.md) - Serve React from this origin and restrict scripts to 'self' - accepted - 2026-09-02
- [0015](0015-self-host-fonts-no-third-party-origins.md) - Self-host JetBrains Mono so the site loads nothing from third-party origins - accepted - 2026-10-30
- [0016](0016-main-is-the-only-branch.md) - Work directly on main; close the dev branch - accepted - 2026-11-08
- [0017](0017-host-domain-email-on-google-workspace.md) - Host ali@pakfro.dev on Google Workspace, keeping DNS at Porkbun - accepted - 2026-12-13
- [0018](0018-one-prerendered-html-page-per-route.md) - Give each page its own URL and prerender it to a committed HTML file - accepted - 2026-12-24
