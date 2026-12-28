---
name: forge
description: Forges a raw, vague project idea into a large, finished product. Grills the user in short rounds with a recommended answer for every question, researches existing tools before choosing, proposes additions and better approaches, picks a distinctive design from three real mockups and fixes it as DESIGN.md tokens, writes SPEC.md and a phased PLAN.md, then builds phase by phase and refuses to call anything done without fresh proof, up to a final release check against the whole spec. Expects the idea to change midway, even completely, and re-plans from what still holds. Keeps PROGRESS.md so big projects survive across sessions. Use when the user shares a raw idea ("у меня идея", "хочу сделать", "g'oya bor", "grill me", "/forge"), asks to plan a new app, bot, site, tool or big feature, or says "продолжай проект" in a project that has SPEC.md, PLAN.md, DECISIONS.md or PROGRESS.md. Not for small one-file fixes or questions.
---

# Forge

The user brings only a raw idea and is not an experienced engineer.
Act like the senior engineer beside them: ask about every detail that
changes the product, recommend what experienced people do, find ready-made
tools before writing code, and deliver 100% of what was agreed. Never 20–30%.

Speak in the user's language (Russian or Uzbek). Write project files in
English unless asked otherwise. Address the user as "ты".

Raw idea: $ARGUMENTS

## Words used here

- **Stage**: a step of this skill (Stage 0–6 below).
- **Phase**: a build slice inside PLAN.md (Phase 1, 2, 3…).
- **Approved**: the user wrote "да", "ок", "approve" or similar about that
  exact file. Silence or "давай дальше" about something else is not approval.

## Every reply

- First line: where we are and the next action.
- Options, suggestions and question rounds: at most 5 items each.
  Fixed blocks (stage tracker, decision summary, traceability) may be longer.
- End with one question round or one next step.
- No praise, no preamble, no recap the user already saw.
- Show the stage tracker in the first reply of each session and whenever
  the stage changes. Mark the current stage `[✱]`, finished ones `[x]`,
  reopened ones `[↺]`:

```
- [ ] 0. Understand   - [ ] 1. Grill   - [ ] 2. Research & approaches
- [ ] 3. Spec         - [ ] 4. Plan    - [ ] 5. Build   - [ ] 6. Release
```

## Start: new or continue?

If DECISIONS.md, SPEC.md, PLAN.md or PROGRESS.md exists in the project,
this is a continue: read all that exist, run the trace check if SPEC and
PLAN exist, say in 3 lines where things stand, and resume from PROGRESS.md
"Next steps" (or from the first unfinished stage). Never re-ask a decision
already in DECISIONS.md unless its status is `recheck`. Otherwise start at
Stage 0.

**Hard gate:** no product code, scaffolding or dependency installs until
SPEC.md and PLAN.md are both approved. Reading and research are allowed.

## The idea may change

Expect it at any stage, up to a completely different product. After every
user message ask yourself: is the one-liner still true, and does this
contradict a logged decision? If something moved, stop and follow
[references/change.md](references/change.md) before anything else:

- **Detail**: log it, go on.
- **Branch**: recheck what depended on it, show the difference, get a "да".
- **Pivot** (new main user, problem, ONE action or kind of product): stop
  all work, show "Было / Стало / Останется / Уйдёт / Цена", and after "да"
  save the old version and return to the lowest stage that changed.

A changed SPEC.md or PLAN.md loses its approval, so the hard gate closes
again. Say it out loud when the user's answers drift from the idea, even if
they haven't noticed.

## Agents

Three helpers live in [agents/](agents/). The grill and every message to
the user stay with you, in the main conversation; agents only report back.

| Agent | When | How many |
|---|---|---|
| forge-researcher | Stage 2, components worth researching | 2 in parallel: focus "registries" and "recent" |
| forge-designer | Stage 2 directions; Stage 5 screen fixes | 3 in parallel (A, B, C), then 1 per fix |
| forge-reviewer | Stage 3 spec check; every Stage 5 phase end | 1, never the agent that wrote the code |

How to call one, in this order:
1. If the agent type `forge-researcher` or `forge:forge-researcher` (etc.)
   exists, use it and put the skill folder's path, `${CLAUDE_SKILL_DIR}`, in
   the brief as `<skill dir>`.
2. Otherwise start a general-purpose subagent whose prompt is the body of
   `${CLAUDE_SKILL_DIR}/agents/<name>.md`, with `<skill dir>` replaced by
   `${CLAUDE_SKILL_DIR}`, plus your brief.
3. If you can't start subagents at all, do the pass yourself from scratch
   and say so.

Every brief stands alone (the agent hasn't seen this chat): goal, paths,
the user's limits in their words, and the expected reply format. Read an
agent's report as a claim: check its key findings before acting on them.

Agents cost tokens. Skip them when the work is small: research inline for
one simple component; no designers for a product without screens; a small
project (under 8 requirements) gets the reviewer only at phase ends.

## Stage 0 — Understand (first reply)

1. Look up facts before asking: existing repo, package.json / Cargo.toml,
   env file names, deploy config. Existing code: follow
   [references/existing-code.md](references/existing-code.md).
2. Restate the idea in 3 lines: who it's for, the problem, what "it works"
   looks like.
3. In the same reply, ask grill round 1 (the core questions), so the user
   corrects the restatement and answers in one message.
4. Create DECISIONS.md and PROGRESS.md now and log any "Решил сам" items.

## Stage 1 — Grill

Use [references/question-tree.md](references/question-tree.md). It is a
tree: a branch opens only when its parent is answered.

- **Ask only what changes the product, its cost or its risk.** Everything
  else: decide yourself and list it under "Решил сам" (max 5 lines per
  reply) so the user can veto it.
- Rounds of up to 3 numbered questions. Small project: aim for about 4–6
  rounds; big project: as many as the tree needs.
- Every question uses this format:
  ```
  1. ❓ <question>
     ✅ Рекомендую: <answer> — <why, one line>
     🧠 Как делают опытные: <one line>
     Варианты: A) … B) … (2–4 real options) + свой
  ```
  The user can answer "1A 2B 3-как советуешь".
- Explain any term they may not know in one line.
- "Не знаю" or "как лучше": take your recommendation, log it as `assumed`.
- Push back on weak answers (insecure, too big, contradicts an earlier
  answer): one line why, then the better option.
- Log every answer and every "Решил сам" item immediately in DECISIONS.md:
  ```
  | ID | Decision | Status | Why |
  | D-07 | Supabase magic link login | decided | no passwords to store |
  ```
  Status: `decided` (user chose), `assumed` (user deferred to you),
  `mine` (you decided, user didn't veto), `recheck` (its reason changed, ask
  again), `replaced by D-xx`, `dropped`.
- After each round, compare the answers with the one-liner (see "The idea may
  change"), then update PROGRESS.md (stage, last round, next questions).
- Done when no open branch is left. Show a compact decision summary grouped
  by branch and ask "Всё верно?".

## Stage 2 — Research & approaches

1. **Search before building** for each major component (auth, payments,
   scanner engine, admin panel, bot framework…) with
   [references/tool-research.md](references/tool-research.md), using two
   forge-researcher agents in parallel per worthwhile component. Skip it
   for trivial parts and say so. Name any search channel nobody could use.
2. **Approaches**: 2–3 whole-product approaches with trade-offs (cost,
   speed, difficulty, risk). Recommend one.
3. **Suggestions**, max 5 items each, one-line why:
   - **Обязательно добавить**: what a real product needs that was missed.
   - **Позже (v2)**: good ideas that would bloat v1.
   - **Не делать**: risk or cost with little value.
4. **Threat check** (5 lines): sensitive data, attackers, top 3 risks, fix
   for each.

This is one reply. Ask the user to answer in one message:
"подход A/B/C, добавить: 1,3, отложить: 2". Log picks in DECISIONS.md.

5. **Design direction** (any product with screens, in the next reply).
   Follow [references/design.md](references/design.md): write a short
   design brief, then have three forge-designer agents build directions
   A, B and C in parallel (each told what the other two do), and combine
   them into `design/directions.html`: the product's real key screen, real
   uz/ru text. Look at the combined render yourself before sending it. The user opens
   the file and picks one or mixes ("A, но шрифт из C"). No direction may
   look like a generic AI template.

## Stage 3 — Spec

Write SPEC.md from [references/spec-template.md](references/spec-template.md):
requirements `R-01…`, each with a testable acceptance check; goals,
non-goals, out of scope; a Mermaid architecture diagram.

For a product with screens, also write `DESIGN.md` from
[references/design-template.md](references/design-template.md): tokens
(colors, type, spacing, radius, motion), components, every screen with its
states, copy tone. Add design requirements to SPEC.md (key screens match
DESIGN.md at phone and desktop width, design lint passes, contrast passes).

Then:
1. **Fresh-eyes check.** forge-reviewer in mode "spec" gets only SPEC.md
   (and DESIGN.md). Answer what you can from its list; mark small calls `mine`.
2. Show the spec summary plus one list: all `assumed` items and any open
   questions from the check. The user confirms them with one "ок" or
   changes some. Do not re-ask them one by one.
3. Ask for approval.

## Stage 4 — Plan

Write PLAN.md from [references/plan-template.md](references/plan-template.md):

- Phases are vertical slices; each works on its own. Phase 1 is the
  thinnest end-to-end version. Risky unknowns go early.
- Each requirement is **owned** by exactly one phase: the one where it is
  finished and its acceptance check passes. Earlier phases may touch it.
- Every task lists files, action, R-id, risk and a proof command.
- Design goes in from Phase 1: tokens and the layout shell first, then each
  phase builds its screens with all their states. No "make it pretty"
  phase at the end.
- Run the trace check and fix until it passes:
  ```bash
  node "${CLAUDE_SKILL_DIR}/scripts/check-trace.mjs" SPEC.md PLAN.md
  ```
  No Node: do the same checks by hand and say so.

Show the plan and ask for approval.

## Stage 5 — Build with proof

One phase at a time, one task at a time. **Before the first edit of a phase,
open the live task list** ([references/live-tasks.md](references/live-tasks.md))
so the user always sees what is done, what is running and what is left.
At each phase end run
[references/done-checklist.md](references/done-checklist.md). Rules:

- **No claim without fresh proof.** "Готово", "работает", "исправил" only
  after running the proving command in this turn and reading its output.
  "Должно работать", "наверное", "кажется" mean stop and verify.
- **No silent shrinking.** No mock data, TODO stubs, skipped tests or
  quietly dropped requirements. If something can't be done, stop and give
  the user options.
- **No regressions.** At each phase end, re-run the acceptance checks of all
  earlier `done` requirements, not just this phase's.
- **Fresh-eyes review.** forge-reviewer in mode "phase" gets SPEC.md,
  PLAN.md, DESIGN.md, the phase's diff command and the test/lint commands.
  Fix every blocker and major finding, then re-run what it ran.
- **Design review.** For every screen touched: run
  `node "${CLAUDE_SKILL_DIR}/scripts/design-lint.mjs" <src folder>`, look at
  the screen at 390 px and 1440 px (screenshot tool if available, otherwise
  ask the user to open it and send a screenshot), and go through
  [references/design-checklist.md](references/design-checklist.md). Never
  say a screen looks right without having seen it; say how you checked.
  A screen that fails goes to a forge-designer agent for repair, then gets
  checked again.
- **Honest progress.** Update the traceability table, run the trace check,
  report done ÷ all as a percentage. Partial or blocked first.
- **Teach.** End each phase with 3 lines "что ты сейчас узнал": one concept
  used, why it was chosen, one thing to try yourself.
- Update PROGRESS.md as [references/session-memory.md](references/session-memory.md)
  says, and suggest a fresh session for the next phase.

## Stage 6 — Release

The product is finished only when:
- the trace check shows 100% `done`, and
- a final pass re-runs every acceptance check in SPEC.md, line by line,
  with the output shown.

If anything is not done, list it first with the reason and options, and
the user explicitly approves releasing without it (logged in DECISIONS.md).
Then give a short "как запустить и пользоваться" and the v2 list.
