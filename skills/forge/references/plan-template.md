# PLAN.md template

~~~markdown
# <Product> — Build plan

Goal: <one-liner from SPEC.md>
Stack: …
Spec: SPEC.md

## Phase 1 — Tracer bullet
Works on its own: <what the user can open and use after this phase>
Covers: R-01, R-02

| # | Files | Action | Why (R-id) | Risk | Proof |
|---|---|---|---|---|---|
| 1.1 | app/login/page.tsx | Login form with magic link | R-01 | Low | `npm run build` exits 0; open /login, sign in |

Testing: unit … / integration … / end-to-end …
Risks & mitigations: …

## Phase 2 — …

## Traceability
| Req | Phase | Status |
|---|---|---|
| R-01 | 1 | todo |

Progress: 0/N requirements done (0%)
~~~

Rules:
- 3–7 phases, each small enough for one session and usable on its own.
- Typical order: thinnest slice, then core happy path, then edge cases and
  polish, then performance, monitoring, analytics.
- Status values: `todo`, `doing`, `done`, `partial`, `blocked`.
- `Covers:` lists the requirements this phase owns (finishes). List each
  ID separately or as a range like `R-03..R-05`.
- The Phase column in the traceability table must match the owning phase.
- Keep the heading `## Traceability` and the table columns as shown; the
  trace check reads them.
- After an idea change, phases already built keep their number only if their
  requirements still stand; changed `done` requirements return to `todo`.
- Red flags to fix before approval: a task without files or proof, a phase
  that only works after a later phase, no testing, no error handling,
  hard-coded secrets.
