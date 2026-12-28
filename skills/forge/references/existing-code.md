# Starting from an existing codebase

When the idea extends a project that already has code, map it before
grilling, so you ask only what the code can't answer.

1. Read README, manifest files (package.json, Cargo.toml), folder layout,
   config, migrations, CI.
2. Write `docs/PROJECT_MAP.md`:
   - Overview (one paragraph)
   - Layers (UI, API, data, workers, infra) with main folders
   - Key concepts and domain terms
   - Guided tour: 5–8 files to read in order, one line each
   - Hotspots: the most complex or fragile files
   - What is unfinished (TODOs, stubs, failing tests)
3. Use a subagent for wide searches if you can; keep the main context small.
4. Show the user the map in 5 lines, then start the grill from what is missing.

For very large repos, the Understand-Anything plugin builds an interactive
knowledge graph of the code; installing it beside this skill is optional.
