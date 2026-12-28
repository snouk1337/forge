<div align="center">

<img src="assets/forge.svg" alt="forge" width="720">

<br>

A Claude Code skill that asks first, plans second,<br>and writes code only after you say yes.

[Русский](README.md)

<br>

## Install

Two commands in Claude Code, one after the other:

```
/plugin marketplace add snouk1337/forge
```

```
/plugin install forge@forge-marketplace
```

Restart Claude Code and describe your idea:

```
/forge:forge I want a Telegram bot for booking haircuts
```

forge talks to you in Russian or Uzbek and writes project files in English.

<br>

## The path of an idea

| Stage | What happens |
|:--:|:--|
| Questions | Asks only what changes the product, and recommends an answer each time |
| Research | Looks for existing tools before writing its own |
| Design | Draws your main screen in three different styles, and you pick |
| Spec | Writes down requirements, each with a way to check it |
| Plan | Splits the work into parts that each work on their own |
| Build | Says "done" only after running the check |
| Release | Checks every requirement again |

Everything is kept in project files. To come back a week later,<br>open the folder and say "продолжай проект" (continue the project).

<br>

## You see what is happening

While it builds, a live task list stays on screen:

<table><tr><td align="left">

```
✔ Read PROGRESS.md and the booking code
✔ Add the bookings table
▶ Connect the "Book" button to the bot
○ Block times that are already taken
○ Run tests and build
○ Update PROGRESS.md
```

</td></tr></table>

An item is ticked only after it has been checked.

<br>

## When the idea changes

An idea can change at any stage, even completely.<br>forge notices, stops, and shows what it was, what it is now,<br>what stays, what goes, and what the change costs.

After your "yes" it saves the old version in `archive`<br>and asks again only about what changed.

<br>

## The design it draws

<img src="assets/design-example.png" alt="A security report screen drawn by the forge-designer agent" width="720">

One direction by the `forge-designer` agent for a code checking service

<br>

## Who works inside

| Agent | Job |
|:--:|:--|
| `forge-researcher` | Finds and compares existing solutions |
| `forge-designer` | Draws one style, so three of them run together |
| `forge-reviewer` | Checks code that someone else wrote |

Agents use up your limit noticeably, so forge skips them on small tasks.<br>The check scripts need [Node.js](https://nodejs.org).

<br>

[MIT license](LICENSE) and [idea sources](CREDITS.md)

</div>
