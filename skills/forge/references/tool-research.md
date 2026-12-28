# Tool research (search before building)

Use for every major component before deciding how to build it.

## 1. Preflight
List which channels you can use right now: repo search, package registry,
web search, GitHub, installed skills (`~/.claude/skills/`), MCP servers.
Name any you can't use. Never report "nothing found" for a channel you
didn't search.

## 2. Define the need
One line: what it must do, language/framework, constraints (budget,
self-hosted, Uzbekistan payments, uz/ru).

## 3. Search
- Repo: does something already do this?
- Registries: npm, crates.io, PyPI.
- Skills and MCP servers that already solve it.
- GitHub: maintained open-source implementations.
- Web: official docs, plus what's new in the last 30 days (releases,
  launches, Hacker News, Reddit). Get current star counts and last commit
  dates from the source, not from old articles.

## 4. Score each candidate (1–5)
Fit · maintained (recent commits) · community · docs · license (MIT/Apache
fine; check others) · dependency weight · security history.
Popularity is a signal, not proof of quality.

## 5. Decide
- **Adopt**: exact fit, healthy, permissive license → use as is.
- **Extend**: good base, partial fit → install and wrap thinly.
- **Compose**: 2–3 small pieces together.
- **Build**: nothing fits → write minimal code, informed by what you saw.

## 6. Report (inside the grill format)
```
❓ Чем делать <component>?
✅ Рекомендую: <candidate> (adopt) — <why>
🧠 Как делают опытные: <what most teams use for this now>
Варианты: A) <candidate> B) <alternative> C) написать своё
Проверил: npm, GitHub, web (за 30 дней). Не смог: <channel>
```

Skip research for trivial parts (a date picker, a slug helper) and say so.
Log the choice in DECISIONS.md with the date checked.
