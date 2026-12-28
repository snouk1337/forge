# Live task list

The user follows the build on screen, often from across the room. One look
must answer: what is done, what is running, what is left.

## How
- Use the built-in task tool: TaskCreate and TaskUpdate, or TodoWrite where
  that is the one available. If they are deferred, load them first. The app
  draws the list and the checkmarks.
- No task tool: print the list yourself when the phase starts and again
  after each finished item, in a code block, with `✔` done, `▶` running,
  `○` waiting, `!` blocked.

## When
- Stage 5: at the start of every phase, before the first edit, and again
  for a repair after a review.
- Other stages: only for silent work of 3 or more steps (research, drawing
  directions, writing the spec). Never for grill questions.

Open with one sentence in the user's language about what this phase does,
then create the whole list at once, so what is left is visible from the start.

## Items
- 5 to 10 per phase, made from the phase's task rows in PLAN.md. Merge tiny
  rows, split a row that would run longer than about 20 minutes.
- Written in the user's language; names of files, commands and routes stay
  as they are.
- A verb and the real thing, 3 to 8 words. The user should be able to tell
  what will exist afterwards.

| Good | Bad |
|---|---|
| Подключить кнопку «Записаться» к боту | Реализовать функционал |
| Открыть /oob/ без входа в аккаунт | Работа над роутами |
| Проверить запись на занятое время | Тестирование |

- First item: read PROGRESS.md and the code to be changed.
- Tests are their own items beside the feature they prove.
- Last three items, always: run tests, build and lint; review with fresh
  eyes; update PROGRESS.md (add "и сделать коммит" only if the user agreed
  to commits).

## Keeping it true
- Exactly one item is running. Mark it running before starting it. Two only
  when agents really work in parallel.
- Tick an item right after its proof passed, one by one, never several at
  the end. Code written but not checked is still running.
- Work discovered on the way becomes a new item at once.
- Blocked: don't tick it. Put the reason in the name ("Оплата: ждём ключ
  Click") and tell the user.
- Dropped by the user: delete the item, don't tick it.
- Don't repeat the list in chat when the app already shows it. Between items
  write only what the user must know or decide.
- The list lives for this session. PLAN.md and PROGRESS.md stay the record:
  after a restart, rebuild the list from them, with proven work left out.
