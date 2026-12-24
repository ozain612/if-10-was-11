# Report

## Summary

Built the full static "If 10 Was 11" site in this folder: base-11 conversion core, counting and multiplication grids, generated equations/constants/fun facts, global switch with hash, converter, exact calculator, accessibility features, light/dark styling, meta tags, favicon and 1200x630 OG image.

Live URL: https://if-10-was-11.vercel.app  
GitHub: https://github.com/ozain612/if-10-was-11

Test result: `npm test` passes, 47 passed / 0 failed. Browser checks with Playwright Chromium passed at 375x812 and desktop, including no horizontal overflow, switch flip, hash, tap reveal, Escape, converter, calculator, no external requests, AA contrast in both themes and reduced motion.

Check by hand in the morning:
1. Open on a phone at 375px, flip the switch, and confirm the hero demo, counting grid, table, equations and constants all change language; tap a number and check the other form.
2. Try converter inputs `10`, `v`, `0.1`, `0.33333333`, and calculator `v+1`, `10×10`, `v×v`, `1÷3`, `1÷0`.
3. Check dark mode, reduced motion, and the social preview image from the live URL.

## Verified

- `node tests/run.js` / `npm test`: 47 passed, 0 failed. Full output below.
- `npm run generate`: rebuilt `data.js` successfully.
- Playwright Chromium browser check (`tools/browser-check.js`, run via `npx -p playwright`): passed. It checked 375x812 viewport with no horizontal page scroll, switch click and both hash states, tap reveal with Escape close, converter `0.1 -> 0.11111111…`, calculator `v+1 -> 10`, no external network requests, screenshots, WCAG AA contrast in light and dark themes, and reduced-motion CSS.
- Screenshots written to `docs/mobile-decimal.png`, `docs/mobile-base11.png`, `docs/desktop.png`.
- `og.png` is 1200x630, rendered from `tools/og.html` with Playwright Chromium. It contains no external resources.
- Vercel production URL returned HTTP 200 after the final redeploy (checked with `curl`), containing `title=If 10 Was 11`, `og:url=https://if-10-was-11.vercel.app` and `og:image=https://if-10-was-11.vercel.app/og.png`. `og.png` itself returned HTTP 200.
- GitHub repo exists at `ozain612/if-10-was-11`; `main` was pushed after every milestone.
- Vercel connected the GitHub repo automatically during deploy, so future pushes auto-deploy.
- Opening `index.html` from disk was exercised through Playwright via a `file://` URL; all requests were local `file:` URLs.

## Full test output

```text
> if-10-was-11@1.0.0 test
> node tests/run.js


== Section 1: round trip ==
PASS integers 0..100000
PASS negatives
PASS huge BigInts

== Section 2: reference table ==
PASS decimal 11 -> 10
PASS decimal 12 -> 11
PASS decimal 100 -> 91
PASS decimal 121 -> 100
PASS decimal 1000 -> 82v
PASS decimal 2026 -> 1582
PASS decimal 299792458 -> 144252569
PASS decimal 9.80665 -> 9.89671875
PASS irrational approx -> 3.16150702
PASS irrational approx -> 2.79v04008
PASS irrational approx -> 1.68866vv0
PASS irrational approx -> 1.46135565
PASS 0.1 -> 0.11111111…
PASS one third -> 0.37373737…
PASS one eleventh -> 0.1
PASS G mantissa first 6 digits -> 1.80517

== Section 7: parser edge cases ==
PASS zero
PASS -0
PASS empty
PASS lone dot
PASS multiple points
PASS invalid characters
PASS uppercase V
PASS leading/trailing whitespace
PASS unicode minus
PASS division by zero

== Section 3: equation values ==
PASS all equation values re-derived by reference
PASS guide equation checks

== Section 4: data.js integrity ==
PASS every value matches reference and flags

== Section 5: runtime vs precomputed ==
PASS converter reproduces every data.js base 11 string
PASS decimal side reproduces every data.js decimal source

== Section 6: calculator ==
PASS precedence: 2 + 3 × 4
PASS parentheses: (v + 1) × v
PASS v + 1 = 10
PASS 10 × 10 = 100
PASS v × v = 91
PASS negative result
PASS division gives repeating result
PASS division by zero is a clear error
PASS invalid characters rejected

== Section 8: HTML consistency ==
PASS data-dec / data-b11 pairs match reference
PASS no duplicate ids
PASS all images have alt

== Section 9: forbidden APIs ==
PASS site files use no floating-point conversion APIs

47 passed, 0 failed
```

## Could not verify

- I could not visually inspect the generated screenshots in this environment; browser assertions verified layout metrics, colors and interactions, but not aesthetic judgement.
- No real screen-reader software was available; ARIA labels and focus behavior were checked in the DOM and with keyboard events only.
- Real touch hardware was not available; tap-to-reveal was tested with Chromium pointer/click events.
- Only Chromium was tested; Safari and Firefox were not.
- A short demo GIF was skipped because no GIF encoder (`ffmpeg`) is installed. Screenshots are provided instead.

## Honest assessment

A stranger should understand the point within a minute: the hero asks the question, the switch immediately changes `10` to `v`, counting shows the next symbol, and `v + 1 = 10` is available in the calculator. The main improvement would be a guided first-interaction prompt that highlights the switch if the visitor does not flip it within a few seconds.

## Unfinished or deferred

- Custom domain `if10was11.com` is deferred by the build guide; only the Vercel default domain is configured.
- Demo GIF skipped as above.
- No separate `vercel git connect` command was needed because Vercel connected GitHub automatically.

## Commits

- `02287a3` M1: conversion core and tests
- `aaa5024` M2: counting grid, multiplication table and reveal system
- `0b3b0d0` M3: generated data, equations, constants, facts and integrity tests
- `f3463e6` M4: global switch, converter and calculator
- `9f19285` M5: polish, meta tags, OG image and browser verification
- `49122f5` remove `package.json` BOM so Vercel could deploy
- `84517db` M6: ship docs and production URL
- Final report verification commit: see `git log --oneline -1`
## Restyle (2026-12-22)

- Switched all UI to self-hosted Montserrat (woff2, weights 400/500/600/700 plus italic 400) with system fallbacks; preloaded 400/700 and enabled tabular numerals.
- Forced a pure black theme (#000000) in all modes by removing light/prefers-color-scheme switching, setting dark color-scheme and 	heme-color, and retuning all text/card/border/accent colors for AA contrast on black.
- Regenerated favicon and og.png to match the black/Montserrat look.
- Added automated tests for no external font/script/image URLs and for black-theme contrast pairs.
- Verified: 
pm test now passes 49/49, and Playwright browser checks passed at 375px/1280px with no horizontal overflow and confirmed Montserrat font loads.
## Palette pass (2026-12-22)

- Applied the exact 5-color palette as CSS variables (--black, --prussian-blue, --orange, --alabaster-grey, --white) and remapped UI roles to them.
- Replaced remaining hardcoded styling colors in CSS/SVG/OG source; regenerated favicon and og.png with the new palette.
- Added/updated contrast test to print a ratio table and verify required palette text/background pairs meet WCAG AA (4.5:1 normal, 3:1 large/UI).
- Verified: 
pm test 49/49 pass; Playwright checks passed at 375px/1280px with no horizontal overflow.
## Light playful palette (2026-12-24)

- Replaced the dark palette with the cream/white/deep-purple/raspberry/blue/orange/green light palette as exact CSS custom properties on `:root`; switched to `color-scheme: light` and `<meta name="theme-color" content="#fff6e5">`.
- Cards, calculator body, table headers and switch track use white with 2–3px accent borders; section headings/borders/highlights rotate through the accents; keypad keys use distinct filled accent colors with white text; rounder shapes, pill buttons/switch, 44px+ targets and a reduced-motion-aware press bounce.
- Regenerated `index.html`, `favicon.svg` and `og.png` in the new palette.
- Updated `tests/run.js`: verifies no hardcoded colors outside `:root`, exact palette values, and parses `style.css` to print and check every text/background and UI-border contrast ratio against WCAG AA. No darkening needed; lowest text ratio is 4.87:1 and lowest UI-border ratio is 3.46:1.
- Verified: `node tests/run.js` 50 passed, 0 failed; Playwright browser checks passed at 375px and 1280px.
