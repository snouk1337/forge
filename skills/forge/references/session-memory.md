# Session memory (PROGRESS.md)

Big projects outlive one session. Keep `PROGRESS.md` in the project root.
Create it in Stage 0. Update it after every grill round, at every stage
change, at every build-phase end, and before you stop.

```markdown
# Progress — <product>

Updated: <date>
Stage: <0-6> — <name>
Build phase: <n> — <name> (Stage 5 only)
Progress: <done>/<total> requirements (<percent>%)

## Last session
- Request: what the user asked for
- Investigated: what you looked at
- Learned: facts or gotchas worth keeping
- Completed: what is proven done (with R-ids)
- Next steps: the next 1–3 concrete actions

## Idea changes
- <date>: was <old one-liner> → now <new one-liner>; why; archive/<folder>

## Open questions for the user
- …

## Blocked
- R-xx: why, what would unblock it
```

Rules:
- Never put secrets, tokens or passwords in it.
- Write only what is true and proven; mark guesses as guesses.
- After a pivot, "Next steps" must describe the new idea only.
- On "продолжай проект": read SPEC.md, PLAN.md, DECISIONS.md,
  PROGRESS.md, run the trace check, then continue from "Next steps".

For automatic memory across all projects, the claude-mem plugin does this
with hooks; this file is the zero-install version.
