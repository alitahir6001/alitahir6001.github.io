# Pocket Professor: Version History

A history of the project across its public repositories, reconstructed from commit history and
version branches. Two eras: **V1** (an AI syllabus generator, Python) and **V2** (an adaptive
learning platform built around a deterministic engine, TypeScript).

- **Started:** idea in 2024, first code 2025-03-27 (first commit)
- **Audience:** service-industry workers (35+) transitioning careers
- **Current status:** live as an invite-only pilot at `learn.pakfro.dev` since 2026-11-14, ahead of
  a small 14-day user test

---

## V1: AI Syllabus Generator (2025)

Stack: **Python**. A command-line app on a local model (**Ollama**), then a **FastAPI** backend on
the **Gemini** API, deployed on **Railway**.
Source: `pocket_professor` (original repo, created 2025-03-27).

| Version | Date | Milestone |
|---|---|---|
| **v0.01**: Q&A prototype | Mar–Apr 2025 | Command-line Q&A: a curated knowledge base first, then a typo match, then an opt-in local LLM via Ollama. (branch `v.01_q&a_(frozen-branch)`) |
| **v0.02**: Syllabus generation | Apr–Jun 2025 | Still command-line: generates a syllabus from the user's answers with a local LLM. (branch `v.02_syllabus-gen`) |
| **v0.03**: MVP build | Jun–Jul 2025 | FastAPI backend on a local model (Ollama + Gemma3), with an HTML demo page. (branch `v0.03_mvp_build`) |
| **v0.04**: TechCrunch demo | Jul 2025 | Switched to the hosted Gemini API and deployed the backend on Railway; the demo page ran on the personal site. (branch `v0.04_techCrunch_demo`) |
| **v0.05**: Detailed system prompts | Jul–Oct 2025 | Pydantic models, refined prompts, security hardening (slowapi rate limiting, CORS, env-var config). (branch `v.05_detailed_systemPrompts`) |
| `main` | Nov 2025 | Default model moved from Gemini Flash to Gemini Pro. |

**Outcome:** a working syllabus generator that proved the idea, the version that ran on the old
personal site. Retired to make way for the V2 rewrite.

---

## V2: Adaptive Learning Platform (2026–present)

A complete rewrite. Stack: **Node · TypeScript · Fastify · PostgreSQL** backend;
**React · Vite · Tailwind** frontend. The design centers on a deterministic adaptation engine:
agents suggest, rules decide, and the same inputs always give the same result (no LLM randomness
in the control path). In the live pilot, one of its five rules (missed sessions) is wired; the
other four are built but not yet used.

| Phase | Date | Milestone |
|---|---|---|
| **The pivot** | Feb 2026 | Behavioral design doc and Phase 1 system architecture. |
| **Agents + engine** | Feb–Mar 2026 | Phase 2 agent contracts (onboarding, professor, career coach) with schema validation. Phase 3 deterministic adaptation engine: 5 priority-ordered rules, fail-closed transactional persistence, audit records. |
| **Runtime** | Mar 2026 | Fastify runtime and Postgres persistence; deterministic smoke checks; patched a Fastify advisory. |
| **Pilot scaffolding** | Apr 2026 | Email-login UI on React + Vite, agent endpoints, Railway deploy guide. Development continued in a clone, `pock_prof_playground` (created 2026-04-12). |
| **Onboarding** | May 2026 | Onboarding flow, Tailwind v4, knowledge-base docs. |
| **Real AI + sprint loop** | Jun 2026 | Live AI through a three-provider fallback. A persisted 14-day sprint with one session a day, a founder-only admin view, a security pass, Railway deploy config. |
| **Live** | Nov 2026 | Deployed as an invite-only pilot at `learn.pakfro.dev` (2026-11-14). Then a student file that records every session and miss, lessons that draw on it, a shorter "welcome back" session after missed days, and one reminder email a day (2026-11-15). Login allowlist, abuse limits and browser security headers (2026-11-16). |

**Model layer:** fallback order **OpenAI → Gemini → Anthropic (Claude)**, over plain HTTP calls with
no provider SDKs; a canned example answer is the last resort if every provider fails.

---

## Repositories

| Repo | Role | Span |
|---|---|---|
| `pocket_professor` | Original repo: full V1 and early V2 history | 2025-03-27 → 2026-04 |
| `pock_prof_playground` | Clone of the original; current development and the live pilot | 2026-04-12 → present |

Dates come from commit history, except the 2024 idea stage, which came before the first commit;
which V1 branch holds each milestone was checked against the
branch record. V2 decisions and their evidence are in `pock_prof_playground/docs/adr/`.
