---
status: accepted
date: 2026-09-02
---
# Serve React from this origin and restrict scripts to 'self'

## Context and Problem Statement
React 18 loaded from the unpkg CDN, so the CSP ([ADR-0009](0009-security-and-seo-headers-as-meta-tags.md)) had to allow a third-party script origin. Any change on the CDN side would run on the site.

## Considered Options
* Keep loading React from unpkg
* Keep the CDN and add Subresource Integrity hashes
* Vendor React into the repository

## Decision Outcome
Chosen option: "Vendor React into the repository", because the owner does not trust unpkg (`c574d3d`, "self host react because i dont trust unpkg").

React and ReactDOM 18.3.1 production builds live in `vendor/`. Both files were checked byte-identical across unpkg and jsdelivr before vendoring, which made SRI unnecessary rather than something to add (`.ai/history.md`, 2026-09-04). The CSP dropped to `script-src 'self'`.

### Consequences
* Good, because no third-party script runs on the site.
* Good, because the site keeps working if the CDN is down or changes.
* Bad, because React upgrades are manual: download, verify, replace.

## More Information
Evidence: `c574d3d`, `8f6d83f`, `aaf0f27`; `vendor/`; `index.html` CSP; `.claude/skills/pakfro-site-architecture-contract/SKILL.md`. Continued by [ADR-0015](0015-self-host-fonts-no-third-party-origins.md).
