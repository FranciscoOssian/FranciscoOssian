---
name: ux-guardrails
description: Guardrails for any UI or interaction change in the portfolio (keep its identity; movement > shape > image > text). Use before and after changing components, styling, layout, motion or copy, and when asked to improve the design.
---

# UX guardrails

Read `doc/ux-guidelines.md` first. For the projects section also read `doc/projects-grid.md`.

## Information language
Movement > shape > image > text. Stop at the first level that works.
Movement and shape are never the only carrier: most visitors see the site once and have not learned any code. Add an accessible label or a word.

## Before changing
1. Is it considerably better for the visitor? If not, keep the current visuals. Additive changes are fine.
2. Does it keep the identity (tokens, shapes)? The identity wins over any generic rule.
3. Does anything move or get hidden? Make sure it can still be found.

## While changing
- Tokens from `tailwind.config.ts`: `primary` (action, selected), `secondary` (titles, hover), `tertiary` (page). Dark only. No new colors, radii or fonts.
- Icons: `@heroicons/react`. No new icon set.
- Motion (`motion/react`) explains a change; no decorative entrances. Respect `prefers-reduced-motion`.
- Touch targets at least 44px, inputs at least 16px, nothing hover-only, no horizontal scroll.
- UI copy in Portuguese (PT-BR). CMS text is the author's: do not rewrite it.
- Never invent project data. A missing CMS field renders nothing.

## After
- [ ] 390x844 and desktop
- [ ] Keyboard path with visible focus
- [ ] Reduced motion checked
- [ ] Skills `web-craft` and `browser-verify`
- [ ] Skill `spec-maintenance` if a rule or behavior changed
