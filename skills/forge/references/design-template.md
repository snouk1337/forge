# DESIGN.md template

~~~markdown
# <Product> — Design

Direction: <A/B/C + name>, picked <date>. Brief: <5 lines from design.md>

## Tokens
| Token | Value | Use |
|---|---|---|
| --color-bg | #F6F4EF | page background |
| --color-surface | … | cards, panels |
| --color-text | … | body text (contrast ≥ 4.5:1 on bg) |
| --color-muted | … | secondary text (contrast ≥ 4.5:1 on bg) |
| --color-border | … | lines, dividers, input borders |
| --color-accent | … | primary actions, links |
| --color-danger | … | errors, destructive actions |
| --font-display | "<family>", fallback | headings |
| --font-body | "<family>", fallback | text |
| type scale | 14 / 16 / 20 / 25 / 31 / 39 px | |
| spacing | 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 | |
| radius | … | |
| shadow | … (or none) | |
| motion | 150 ms ease-out for feedback; reduced-motion: none | |
| data colors | … | product data only (e.g. RAL frame colors), not UI |

## Components
| Component | Variants | States |
|---|---|---|
| Button | primary, secondary, danger | default, hover, focus, pressed, disabled, loading |
| Input | text, phone, number | default, focus, error + message, disabled |

## Screens
| Screen | Job | States | Phone notes |
|---|---|---|---|
| Catalog | dealer finds and adds items | loading, empty, error, long names | 1 column, sticky cart |

## Copy
Tone: <three words>. Languages: uz (default?) / ru. Longest-label rule.

## Never
- <things this product must never look like>
~~~
