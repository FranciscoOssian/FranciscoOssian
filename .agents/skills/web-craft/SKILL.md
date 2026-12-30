---
name: web-craft
description: Typography, spacing, accessibility, motion, performance and "generic AI look" checklist for this site. Use when polishing, reviewing or auditing any page or component.
---

# Web craft

`ux-guardrails` says what must not change. This says what "finished" means.
When a rule here conflicts with the site's identity, the identity wins.

## Typography
- Titles: one size per level. Section titles share one style; a card title is clearly smaller.
- Running text: 45-80 characters per line (`max-w-[65ch]`), line-height about 1.5, left aligned.
- `text-wrap: balance` on headings, `pretty` on paragraphs.
- Sentence case for long or CMS-authored titles. All caps only on short section titles.
- Text 12px minimum; inputs 16px.

## Spacing and layout
- 4px steps. Space inside a group is smaller than space between groups.
- Text never touches a border. Align to shared edges.
- Not everything is a card: use spacing or a divider for plain facts.
- Check 320, 390, 768, 1024 and 1440px. No horizontal scroll.

## Interaction and accessibility (WCAG 2.2 AA)
- Targets: 24px minimum, 44px on touch.
- Visible `:focus-visible` everywhere. Hidden panels are `inert`.
- Contrast 4.5:1 for text, 3:1 for large text and controls.
- One `h1`, no skipped heading levels, landmarks `header`/`main`/`footer`, skip link.
- Every image and icon link has a meaningful name, or empty `alt` when decorative.
- Links navigate, buttons act. Never nest one in the other.

## Motion
- Motion answers a user action or draws attention once. No fade-on-scroll per section.
- Animate `transform` and `opacity`. Honor `prefers-reduced-motion`.
- Content never depends on an animation to become visible.

## Generic "AI look" to avoid
Purple gradients; glass and glow everywhere; grid of identical icon cards; eyebrow labels
above headings; meta joined with "•"; arrows stapled to every link; decorative 01/02/03;
one colored word as emphasis; filler copy ("leve ao próximo nível"); invented numbers.
Space Grotesk and green on near-black appear in these lists too: here they are the owner's
identity, so keep them.

## Performance and SEO
- LCP image has `priority`; others lazy. Media has reserved size (CLS).
- Internal links exist in server HTML. Canonical, title, description and OG per route.

## Check
Run `browser-verify`, then an axe-core pass on each route, at desktop and phone.

## Sources
- https://github.com/vercel-labs/web-interface-guidelines
- https://github.com/funboy322/avoid-ai-design
- https://github.com/miqdadbadjuber/anti-slop
- https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/typography
- https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/
