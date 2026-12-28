# Question tree

A branch opens only when its parent is answered. Depth-first on the core
(branch 1) before anything else. Skip a branch that clearly doesn't apply
and say so in one line. Ask only what changes the product, its cost or its
risk; decide the rest yourself under "Решил сам".

## Contents
1. Core (root)
2. Users and access (needs 1)
3. Data (needs 1)
4. Design and feel (needs 1)
5. Integrations (needs 1, 3)
6. Stack and hosting (needs 1, 5)
7. Security (needs 2, 3)
8. Money, limits, operations (needs 1, 6)
9. Done means (always last)

## 1. Core (root, ask in round 1)
- Who is the one main user? What do they do today without this?
- The ONE action that must work for the product to be worth it?
- What happens before and after that action?
- MVP boundary: smallest version that solves the problem?

## 2. Users and access
- Accounts needed? Roles (user / admin / dealer…)?
  - For each role: how do they log in? (users, and separately staff/admin)
  - What can each role see and change?
- Languages: uz, ru, en? Default?

## 3. Data
- Main objects (user, order, product, scan…) and their key fields?
  - Where does each come from: user input, import, API?
  - What must never be lost? Backups?
  - Files or images? Where stored, size limits?
  - What is deleted and when?

## 4. Design and feel
Ask only these; the rest is decided in Stage 2 with real mockups
(see design.md), because a beginner can't judge design in words.
- Who looks at the screens and where (dealer on a phone in a shop, owner
  at a desk…)? That decides density, size and phone-first vs desktop-first.
- 2–3 real sites or apps whose look the user likes, and what exactly they
  like in each (a screenshot is better than a name).
- Three words for the feel (strict, premium, friendly, fast…), and one
  thing it must never look like.
- Brand assets that already exist: logo, colors, photos, fonts?

## 5. Integrations
- Telegram bot, payments (Click, Payme), SMS, email, maps, AI APIs?
  - For each: what triggers it, what happens if it's down?
  - Webhooks in or out?

## 6. Stack and hosting
Default to the user's usual stack (Next.js + Supabase + Vercel; Rust +
Docker for tools); ask only if the idea needs something else. Tool choices
themselves are decided in Stage 2 research, not here.
- Web, mobile web, desktop, CLI, bot, or several?
- Real-time needed?
- Where does it run, and who pays for it?

## 7. Security
- Sensitive data (personal, payments, credentials, scan results)?
  - Who could attack it and why?
  - Validation, rate limits, secrets handling, RLS, audit log?
- Legal: is the action allowed (only owned targets, personal-data rules)?

## 8. Money, limits, operations
- Free or paid? Monthly budget for APIs and hosting?
- Expected users/requests per day at launch?
- Who fixes it when it breaks? Alerts?

## 9. Done means (always ask)
- What does the finished v1 look like in one sentence?
- Deadline? Hard or soft?
- What would make the user say "это только 30% от того, что я просил"?
  Turn every answer into a requirement.
