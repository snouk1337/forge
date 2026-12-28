# Design (Stage 2 direction → Stage 3 DESIGN.md → Stage 5 review)

The user has no design training and has been burned by weak design before.
So design is never left to "make it nice later": it is decided early, on
real mockups, written down as tokens, and checked on every screen.

## Contents
1. Design brief
2. Three directions
3. Principles (what makes it not look like an AI template)
4. Local specifics: Uzbek and Russian
5. Pick, then tokens

## 1. Design brief (5 lines, show it to the user)
- Product type: brand (landing, shop, portfolio: personality first) or
  product (cabinet, admin, dashboard, bot mini-app: clarity first).
- Who looks at it, on what device, in what situation.
- The one job of the main screen.
- Feel in three words, and what it must never look like.
- What from the subject's own world can carry the look (materials,
  colors, shapes, documents, tools of that trade). This is where a
  distinctive design comes from, not from trends.

## 2. Three directions (`design/directions.html`)
One self-contained HTML file, no build step, opens by double-click.
- Three sections A, B, C, each the product's real key screen (not a
  generic hero), with real uz/ru text and realistic data.
- The directions must differ in at least two of: type pairing, color
  logic, layout structure, density. Three shades of one idea is a failure.
- Each section starts with: name of the direction, 4–6 hex colors with
  roles, fonts, one sentence on why it fits this brief.
- Show each direction at phone width (390 px frame) and desktop width.
  Desktop is its own layout that uses the width (side panel, table, cart
  beside the list), never a stretched phone screen.
- Before sending the file, render it and look at it yourself (screenshot
  tool if you have one). Fix overlaps, cut-off text and overflow first.
- Ask: "A, B или C? Можно смешать: «A, но шрифт из C»."
- If the user can't decide, recommend one and say why in one line.

## 3. Principles
Type
- One family, or two clearly different ones (e.g. a serif display + a sans
  for body). A clear type scale (e.g. 1.25 ratio), body 16 px or more,
  lines under ~75 characters.
- Avoid defaulting to Inter, Roboto, Arial or system UI just because they
  are safe. If one of them is the right call, say why.

Color
- 4–6 base UI colors with named roles (background, surface, text, muted,
  border, accent, danger). Neutrals slightly tinted toward the brand, not
  pure gray. Colors that are product data (a frame's RAL color, a status
  badge set) are listed separately and don't count toward the 4–6.
- Text contrast at least 4.5:1 (3:1 for large text). Never gray text on a
  colored background.
- Known AI defaults to avoid unless the brief truly calls for them: purple
  to blue gradients, near-black with one neon accent, cream with a
  terracotta accent, dark glows.

Layout
- Start from the content and the one job, not from a template. Hierarchy
  comes from size, weight and space before color and boxes.
- Avoid the generic kit: identical rounded cards with one soft shadow,
  cards inside cards, a tiny all-caps label above every heading, a big
  number + small label stats row, colored side borders on cards.
- Spacing from one scale (4/8 px steps). Same thing, same spacing.

Motion
- Little and purposeful: feedback on the user's action, one considered
  moment at most. No fade-and-slide on every section, no bounce easing.
- Only animate transform and opacity; respect prefers-reduced-motion.

Words
- Write from the user's side, sentence case, active voice. A button says
  what happens ("Отправить заказ"), errors say what happened and how to fix.

Before finishing any screen: remove one element that doesn't earn its place.

## 4. Local specifics: Uzbek and Russian
- Fonts must cover Cyrillic and Uzbek Latin, including oʻ and gʻ (the
  ʻ sign is U+02BB). Check the font's character set before picking it.
- Russian and Uzbek text is often 20–40% longer than English. Buttons,
  menus and table headers must survive the longest of the two languages.
- Language switch visible and remembered; numbers and dates via Intl with
  the right locale. Currency: "soʻm" in Uzbek Latin (with ʻ U+02BB),
  "сум" in Russian: 12 500 soʻm / 12 500 сум. Check the font has the
  thousands-separator glyph Intl produces (narrow no-break space).
- Ask which language is the default; it decides which text you design
  around first.
- Many users are on mid-range Android phones and mobile data: keep fonts
  to 2 files or fewer per family, compress images, phone-first for B2C.

## 5. Pick, then tokens
After the pick, write DESIGN.md (references/design-template.md) and put
the tokens in one place in code (CSS variables or Tailwind theme). Every
color, font, radius and shadow in components comes from tokens; the
design lint checks this.
