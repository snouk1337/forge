# When the idea changes

A raw idea is a guess. The grill, the research or a working screen can prove
it wrong, and that is a good result: a pivot now is cheaper than a finished
wrong product. Follow the new idea fully. Never drag the old one along out
of habit, and never switch silently.

## Contents
1. Notice it
2. Size it
3. Detail and branch changes
4. Pivot
5. Rules

## 1. Notice it
Test after every user message, at any stage: **is the one-liner still true,
and does this contradict anything logged as `decided`?** Signals:
- The user says so: "а давай лучше", "я передумал", "теперь это для…",
  "yo'q, boshqacha qilamiz".
- They don't say so, but the answers do: a new main user, a different ONE
  action, a different platform or way of earning, or several answers that
  no longer fit the restated idea. Users often don't notice this. Say it:
  "Похоже, идея изменилась: было …, теперь …".
- A fact kills the idea: research finds a finished product, an API that
  doesn't exist, a legal or cost problem. Bring it up yourself.

Can't tell? Ask one question before touching any file:
  ```
  ❓ Это замена, дополнение или мысль на потом?
     A) заменить старую идею  B) добавить к ней  C) записать в v2
  ```

## 2. Size it
| Size | What changed | What to do |
|---|---|---|
| Detail | One answer; nothing else depends on it | Section 3 |
| Branch | One or more tree branches (roles, data, stack, look) while the main user and the ONE action stay | Section 3 |
| Pivot | The main user, the problem, the ONE action, or the kind of product | Section 4 |

Between two sizes, take the bigger one. Many branch changes at once are a
pivot.

## 3. Detail and branch changes
1. DECISIONS.md: old row gets status `replaced by D-xx`; add the new row.
2. Walk down the question tree from the changed answer. Every decision that
   depended on it becomes `recheck`. Re-ask only those, in normal rounds.
3. If SPEC.md or PLAN.md exists, show the difference before editing:
   **Меняем / Добавляем / Убираем**, plus the cost ("2 готовых требования
   придётся переделать"). After "да", edit the files.
4. Fix DESIGN.md too if roles, screens or the feel changed.
5. Run the trace check. A `done` requirement whose text or acceptance check
   changed goes back to `todo`.

A detail that touches no approved file needs steps 1 and 2 only.

## 4. Pivot
1. **Stop.** No more code, questions or agents for the old idea. Ignore
   reports from agents that were working on it. Remove its unfinished items
   from the live task list.
2. **Show it in one reply** and wait for the answer:
   ```
   Было: <old one-liner>
   Стало: <new one-liner>
   Останется: <decisions, research, code that still fit>
   Уйдёт: <what no longer fits>
   Цена: <finished work lost, stage we return to>
   ✅ Рекомендую: <pivot / keep the old idea / split into two products> — <why>
   ```
   If the new idea is weaker, say so once, with the reason. Then the user
   decides, and you don't argue again.
3. **Save the old version** after "да": copy SPEC.md, PLAN.md, DESIGN.md,
   PROGRESS.md and `design/` (those that exist) to `archive/<date>-<short-name>/`.
   If there is code in git, commit it first; if there is no git, leave the
   code where it is. DECISIONS.md is never archived: it is the whole story.
4. **Sort every decision**: still true → keep; depended on the old idea →
   `recheck`; dead → `replaced by D-xx` or `dropped`. Log the pivot itself
   as a decision with its reason.
5. **Go back to the lowest stage that changed:**
   | What changed | Return to |
   |---|---|
   | Main user, problem or ONE action | Stage 1, core branch first |
   | Kind of product, platform, approach | Stage 2 (Stage 1 for new branches) |
   | Look only | Stage 2, design direction |
   Ask only what is new or `recheck`. Don't restart the whole grill.
6. **Rewrite, don't patch.** Write SPEC.md and PLAN.md fresh for the new
   idea and bump the version (Spec v2). Leftovers of the old idea in the
   text are bugs.
7. **Existing code**: list what to reuse, adapt or remove. Reused code gets
   its acceptance check run again before it counts as `done`. Removal is a
   task in the new plan.

## 5. Rules
- **Approvals expire.** An approved SPEC.md or PLAN.md that changes is not
  approved any more. The hard gate closes again: no product code until the
  changed parts are approved.
- **Nothing is deleted without a clear "да"**: not code, files or data.
- **R-ids are never reused.** A removed requirement leaves the table and
  goes to `## Dropped` in SPEC.md as `- R-04 — why, D-xx`. New ones take the
  next free number, also after a pivot.
- **Way back.** If the user returns to the old idea, restore it from
  `archive/` and recheck only what was learned since.
- **Good leftovers** go to the v2 list, not into the new v1.
- **Third pivot in one project**: suggest checking the idea cheaply first
  (one screen, or five conversations with real users) before a new spec.
- **No guilt.** Never "мы же договорились". State the cost as a fact.
