# AGENTS.md

Portfolio and blog (foln.dev): Next.js App Router, TypeScript, Tailwind, motion. Versions in `package.json`. Content comes from the `foln-cms-md` repository through the GitHub GraphQL API.

## Read as needed
`doc/prod-spec.md`, `doc/system-spec.md`, `doc/ux-guidelines.md`, `doc/projects-grid.md`, `doc/decisions.md`.

## Rules
1. Keep the visual identity; change existing visuals only for a clear quality gain.
2. Movement > shape > image > text, never as the only carrier of information.
3. Never invent content or CMS data.
4. Verify UI changes in a real browser.
5. Never commit secrets.
6. The owner is learning along the way: explain decisions and guide before handing over code.

## Skills (`.agents/skills`, canonical)
`ux-guardrails`, `web-craft`, `browser-verify`, `spec-maintenance`, `illustrator`.
Mirror them with `node scripts/sync-skills.mjs`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
