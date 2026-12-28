# Done checklist (every build-phase end in Stage 5)

## Proof gate (for every claim)
1. Name the command or click path that proves it.
2. Run it fresh, now.
3. Read the whole output: exit code, failure count.
4. Only if the output confirms it, say it's done. Otherwise state the real
   status with the evidence.

| Claim | Counts as proof | Doesn't count |
|---|---|---|
| Tests pass | Test run with 0 failures, this turn | An earlier run, "should pass" |
| Build works | Build command exit 0 | Linter passing |
| Bug fixed | The original symptom tested and gone | "Code changed" |
| Subagent finished | The diff shows the change | Its own "success" message |
| Requirements met | Line-by-line check against SPEC.md | Tests passing alone |

## Phase checklist
- [ ] Every R-id this phase owns passed its acceptance check (proof shown).
- [ ] Acceptance checks of all earlier `done` requirements re-run and still pass.
- [ ] Build, lint, type-check, tests pass (commands and results shown).
- [ ] No mock data, hard-coded secrets, TODO stubs or skipped tests.
- [ ] Error and empty states exist for every new screen.
- [ ] Design review done for every touched screen (design-checklist.md,
      design-lint.mjs passes, screens seen at 390 and 1440 px).
- [ ] Security items handled (validation, auth checks, RLS, rate limits).
- [ ] forge-reviewer (or a from-scratch pass if no subagents) reviewed the
      phase; blockers and majors fixed and re-checked.
- [ ] Traceability table updated; `check-trace.mjs` passes; real % reported.
- [ ] Partial or blocked items reported first, with options.
- [ ] Live task list matches reality: nothing ticked without proof, nothing
      left running.
- [ ] DECISIONS.md and PROGRESS.md updated.
- [ ] 3-line "что ты сейчас узнал" written.

If a check fails: fix, re-run, then mark done. If you can't fix it: stop
and ask. Never mark it done anyway.
