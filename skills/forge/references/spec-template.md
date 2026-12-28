# SPEC.md template

~~~markdown
# <Product name> — Spec v1

## One-liner
<who> can <do what> so that <outcome>.

## Goals
- …

## Non-goals (v1)
- …

## Chosen approach
<approach picked in Stage 2 and why; rejected approaches in one line each>

## Users and roles
| Role | Can do |
|---|---|

## Requirements
| ID | Requirement | Acceptance check (how we verify) | Priority |
|---|---|---|---|
| R-01 | User can sign in with magic link | Open /login, enter email, click link in mail, land on /dashboard | must |

## Architecture
```mermaid
flowchart LR
  User --> Web[Next.js app] --> DB[(Supabase)]
  Web --> Bot[Telegram bot]
```

## Data model
<objects, key fields, relations>

## Integrations
| Service | Trigger | If it fails |
|---|---|---|

## Tools chosen
| Need | Tool | Decision (adopt/extend/compose/build) | Checked on |
|---|---|---|---|

## Design
See DESIGN.md (chosen direction: <A/B/C>, picked on <date>).

## Security
- Sensitive data:
- Top risks and mitigations:

## Out of scope (v1)
- …

## Dropped
- R-04 — <why it was removed, D-xx> (leave the section out if empty)

## Decisions
See DECISIONS.md. No `assumed` items left: yes/no
~~~

Rules: every requirement is testable by a person in under 2 minutes or by
a command. Vague words ("fast", "nice", "secure") must become a check.
After a pivot write the spec fresh and raise the version (Spec v2). Never
reuse the ID of a dropped requirement.
Requirement IDs use the form `R-01`, `R-02`… so the trace check finds them.
