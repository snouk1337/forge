# Design checklist (every screen, every build phase)

Look at the screen first (390 px and 1440 px), then go through this list.
Report each failed item with file:line where it applies.

## 1. Seen, not assumed
- [ ] Screenshot taken at 390 and 1440 px (or the user sent one). Say which.
- [ ] Matches DESIGN.md: tokens, components, chosen direction.
- [ ] At 390 px nothing is cut off and there is no sideways scroll; chip and
      tab rows wrap or scroll on purpose.
- [ ] At 1440 px the layout uses the width (it is not a stretched phone).
- [ ] Buttons and inputs keep their height and padding in every state.

## 2. Accessibility (fix first)
- [ ] Text contrast ≥ 4.5:1 (large text ≥ 3:1), incl. placeholder and muted text.
- [ ] Visible focus on every interactive element; outline never removed without a replacement.
- [ ] Buttons are `<button>`, links are `<a>`; icon-only buttons have `aria-label`.
- [ ] Images have `alt` (empty for decorative) and width/height.
- [ ] Touch targets ≥ 44×44 px on phone.

## 3. States and content
- [ ] Loading, empty, error and success states exist and look designed.
- [ ] Longest Russian/Uzbek label fits; long names wrap or truncate cleanly.
- [ ] Forms: labels, right input type, inline errors, first error focused.
- [ ] Destructive actions confirm or offer undo.

## 4. Consistency
- [ ] Every color, font, radius, shadow comes from tokens (design lint passes).
- [ ] Same element, same look and spacing everywhere.
- [ ] One clear primary action per screen.

## 5. Not a template
- [ ] None of the generic patterns from design.md §3 slipped in.
- [ ] Remove one element that doesn't earn its place.

## 6. Motion and speed
- [ ] Animations use transform/opacity only, no `transition: all`, reduced motion respected.
- [ ] Images compressed and lazy below the fold; fonts ≤ 2 files per family.
