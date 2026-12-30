---
name: browser-verify
description: Verify front-end changes in a real browser at desktop and mobile sizes. Use after changing layout, interactions, motion or navigation, or when something "looks broken" or cannot be tapped.
---

# Browser verification

A passing build does not catch overflow, overlapping elements or runtime errors.

## Run
Needs `.env` with `GITHUB_PERSONAL_ACCESS_TOKEN` (content comes from `foln-cms-md`), Chrome/Chromium and `npm i -D playwright-core`.

```bash
npm run lint && npm run build && npm run start   # terminal 1
node scripts/verify/smoke.mjs                    # terminal 2
```

`CHROME_PATH` defaults to `/usr/bin/google-chrome`. `ROUTES=/,/blog,/blog/<slug>` adds routes; add every new route to the default list.

It checks page errors, HTTP status and horizontal overflow. Screenshots go to `scripts/verify/out/`: open and look at them.

## Debugging a tap or click
Reproduce it, hit-test with `document.elementFromPoint`, fix, then add a check to `smoke.mjs`.
