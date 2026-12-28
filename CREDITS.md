# Credits

Written in our own words. Ideas taken from these open-source projects
(licenses checked on 2026-12-28; no text copied):

- grill-me / grilling, to-spec, handoff by Matt Pocock (mattpocock/skills):
  question rounds on the decision "frontier", a recommended answer per question,
  facts looked up by the agent, decisions left to the user.
- Superpowers by Jesse Vincent (obra/superpowers): brainstorming (2–3 approaches,
  hard gate before code, fresh subagent reviews the design), writing-plans
  (exact files and proof per task, spec coverage self-check),
  verification-before-completion (no claim without fresh proof).
- ECC by affaan-m (MIT): planner agent (phase order, File/Action/Why/Risk,
  testing strategy, red flags), search-first skill (adopt/extend/compose/build,
  report skipped search channels), fresh-context code and security review.
- archify by tt-a1i (Apache-2.0): validator loop where a non-zero exit is never
  success, and saying plainly what was dropped or assumed.
- Understand-Anything by KnowifyLab (MIT): project map with layers, guided tour
  and complexity hotspots before working on existing code.
- claude-mem by thedotmack (Apache-2.0): session summary fields
  (request, investigated, learned, completed, next steps) and resume on start.
- Paperclip by paperclipai (MIT): one task at a time, every task tied to a goal,
  blocked work reported with what would unblock it.
- last30days-skill by mvanhorn (MIT): check what changed in the last 30 days and
  live repo stats before choosing tools; popularity is not quality.
- i-have-adhd by ayghri (MIT): lead with the next action, short lists, one next step.
- Anthropic's skill authoring best practices: short description with triggers,
  SKILL.md under 500 lines, references one level deep, evals first.
- Design (references/design*.md, scripts/design-lint.mjs), ideas only, in our own words:
  - frontend-design by Anthropic (anthropics/skills, Apache-2.0): brief first, ideas
    from the subject's own world, 4–6 named colors, deliberate type, sparing motion,
    known AI defaults to avoid, remove one element before finishing.
  - Impeccable by Paul Bakaus (Apache-2.0): PRODUCT.md/DESIGN.md design context,
    brand vs product modes, deterministic anti-pattern detection.
  - taste-skill by Leonxlnx (MIT): write real copy before layout, check renders at
    phone and desktop widths.
  - UI UX Pro Max by nextlevelbuilder (MIT): priority order with accessibility first,
    a persisted design-system file.
  - Web Interface Guidelines by Vercel Labs (no license declared, so only general
    ideas are used, no text): focus, forms, motion, images, i18n review rules.
- Agents (agents/*.md), in our own words:
  - Claude Code subagents docs (Anthropic): agent file format, tool limits,
    user-level agents folder, parallel subagents.
  - ECC by affaan-m (MIT): separate planner/researcher, code-reviewer and
    security-reviewer agents working from a fresh context.
  - Superpowers by Jesse Vincent: a fresh subagent checks the design doc; never
    trust an agent's own "success" report, check the diff.
  - grilling by Matt Pocock: facts are looked up by sub-agents, decisions stay
    in the main conversation with the user.

