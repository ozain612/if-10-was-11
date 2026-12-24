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
## Contrast and display audit (2026-12-24)

- Added `tools/contrast-audit.js`: loads the real rendered page in Playwright Chromium at 375px and 1280px in Decimal and Base 11 modes, reads computed foreground colors and ancestor-composited backgrounds (blending rgba/transparent and gradients), and checks normal text (>=4.5:1), large text (>=3:1) and UI borders/focus rings (>=3:1) across default, hover, keyboard focus, active/pressed, tap-to-reveal, simulated-disabled, placeholder, subscript and badge states. Writes `docs/contrast-report.md` and annotated failure screenshots; exits 1 on any failure.
- Result: 454 checks, 0 failures (lowest text 4.84:1 on revealed tint, lowest UI border 3.46:1 on table gridlines). No accent darkening needed; details in `DECISIONS.md`.
- Added `tools/display-audit.js` plus Section 12 in `tests/run.js`: subscript `₁₁` is a presentational `::after` only (absent from decimal text, present on every base-11 number in base-11 mode), all displayed numbers are capped at 8 fractional digits with `≈`/`…`, repeating values verified in both systems, G scientific notation card explicitly labels its mantissa/exponent, and rendered number slots are checked against `data.js`.
- `npm test` now runs `tests/run.js` followed by both browser audits, skipping them gracefully if Playwright is unavailable.

# Rendered contrast audit

Measured on the real rendered page at 375px and 1280px in Decimal and Base 11 modes with Playwright Chromium, walking ancestor backgrounds and blending transparency/gradients.

- Checks: 458, failures: 0
- Thresholds: 4.5:1 normal text, 3:1 large text (>=24px or >=18.66px bold) and UI borders/focus rings.

| Selector | Mode | State | Foreground | Background | Ratio | Pass/Fail |
|---|---|---|---|---|---:|---|
| span.value | decimal | tap-to-reveal (375px) | #c4146f | #f9e7f1 | 4.84:1 | PASS |
| button.num.swap::after | decimal | tap-to-reveal (375px) | #c4146f | #f9e7f1 | 4.84:1 | PASS |
| h2#equations-title | decimal | default (375px) | #b84a00 | #fff6e5 | 4.87:1 | PASS |
| article.card.equation-card::border | decimal | default (375px) | #b84a00 | #fff6e5 | 4.87:1 | PASS |
| h2#equations-title | base11 | default (375px) | #b84a00 | #fff6e5 | 4.87:1 | PASS |
| article.card.equation-card::border | base11 | default (375px) | #b84a00 | #fff6e5 | 4.87:1 | PASS |
| h2#equations-title | decimal | default (1280px) | #b84a00 | #fff6e5 | 4.87:1 | PASS |
| article.card.equation-card::border | decimal | default (1280px) | #b84a00 | #fff6e5 | 4.87:1 | PASS |
| h2#equations-title | base11 | default (1280px) | #b84a00 | #fff6e5 | 4.87:1 | PASS |
| article.card.equation-card::border | base11 | default (1280px) | #b84a00 | #fff6e5 | 4.87:1 | PASS |
| h2#constants-title | decimal | default (375px) | #0a7a4a | #fff6e5 | 5.02:1 | PASS |
| h2#facts-title | decimal | default (375px) | #0a7a4a | #fff6e5 | 5.02:1 | PASS |
| article.card.constant-card::border | decimal | default (375px) | #0a7a4a | #fff6e5 | 5.02:1 | PASS |
| article.card.fact-card::border | decimal | default (375px) | #0a7a4a | #fff6e5 | 5.02:1 | PASS |
| h2#constants-title | base11 | default (375px) | #0a7a4a | #fff6e5 | 5.02:1 | PASS |
| h2#facts-title | base11 | default (375px) | #0a7a4a | #fff6e5 | 5.02:1 | PASS |
| article.card.constant-card::border | base11 | default (375px) | #0a7a4a | #fff6e5 | 5.02:1 | PASS |
| article.card.fact-card::border | base11 | default (375px) | #0a7a4a | #fff6e5 | 5.02:1 | PASS |
| h2#constants-title | decimal | default (1280px) | #0a7a4a | #fff6e5 | 5.02:1 | PASS |
| h2#facts-title | decimal | default (1280px) | #0a7a4a | #fff6e5 | 5.02:1 | PASS |
| article.card.constant-card::border | decimal | default (1280px) | #0a7a4a | #fff6e5 | 5.02:1 | PASS |
| article.card.fact-card::border | decimal | default (1280px) | #0a7a4a | #fff6e5 | 5.02:1 | PASS |
| h2#constants-title | base11 | default (1280px) | #0a7a4a | #fff6e5 | 5.02:1 | PASS |
| h2#facts-title | base11 | default (1280px) | #0a7a4a | #fff6e5 | 5.02:1 | PASS |
| article.card.constant-card::border | base11 | default (1280px) | #0a7a4a | #fff6e5 | 5.02:1 | PASS |
| article.card.fact-card::border | base11 | default (1280px) | #0a7a4a | #fff6e5 | 5.02:1 | PASS |
| span.tag | decimal | default (375px) | #b84a00 | #ffffff | 5.23:1 | PASS |
| button | decimal | default (375px) | #ffffff | #b84a00 | 5.23:1 | PASS |
| button.num.swap::border | decimal | default (375px) | #b84a00 | #ffffff | 5.23:1 | PASS |
| button::border | decimal | default (375px) | #b84a00 | #ffffff | 5.23:1 | PASS |
| span.tag | base11 | default (375px) | #b84a00 | #ffffff | 5.23:1 | PASS |
| button | base11 | default (375px) | #ffffff | #b84a00 | 5.23:1 | PASS |
| button.num.swap::border | base11 | default (375px) | #b84a00 | #ffffff | 5.23:1 | PASS |
| button::border | base11 | default (375px) | #b84a00 | #ffffff | 5.23:1 | PASS |
| span.tag | decimal | default (1280px) | #b84a00 | #ffffff | 5.23:1 | PASS |
| button | decimal | default (1280px) | #ffffff | #b84a00 | 5.23:1 | PASS |
| button.num.swap::border | decimal | default (1280px) | #b84a00 | #ffffff | 5.23:1 | PASS |
| button::border | decimal | default (1280px) | #b84a00 | #ffffff | 5.23:1 | PASS |
| span.tag | base11 | default (1280px) | #b84a00 | #ffffff | 5.23:1 | PASS |
| button | base11 | default (1280px) | #ffffff | #b84a00 | 5.23:1 | PASS |
| button.num.swap::border | base11 | default (1280px) | #b84a00 | #ffffff | 5.23:1 | PASS |
| button::border | base11 | default (1280px) | #b84a00 | #ffffff | 5.23:1 | PASS |
| span.brand-mark | decimal | default (375px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| span.brand-mark | decimal | default (375px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| h2#converter-title | decimal | default (375px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| div.card.tool-card::border | decimal | default (375px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| button#mode-switch.switch::outline | decimal | keyboard focus (375px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| button.num.swap::outline | decimal | keyboard focus (375px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| button#mode-switch.switch::border | decimal | hover (375px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| button.num.swap::border | decimal | hover (375px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| button.num.swap::border | decimal | tap-to-reveal (375px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| span.brand-mark | base11 | default (375px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| span.brand-mark | base11 | default (375px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| h2#converter-title | base11 | default (375px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| button#mode-switch.switch::border | base11 | default (375px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| span#mode-badge.badge::border | base11 | default (375px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| button.num.swap::border | base11 | default (375px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| button.num.swap::outline | base11 | default (375px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| div.card.tool-card::border | base11 | default (375px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| button#mode-switch.switch::border | base11 | keyboard focus (375px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| button#mode-switch.switch::outline | base11 | keyboard focus (375px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| button.num.swap::outline | base11 | keyboard focus (375px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| span#mode-badge.badge::border | base11 | keyboard focus (375px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| button#mode-switch.switch::border | base11 | hover (375px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| button.num.swap::border | base11 | hover (375px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| button.num.swap::border | base11 | tap-to-reveal (375px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| span.brand-mark | decimal | default (1280px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| span.brand-mark | decimal | default (1280px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| h2#converter-title | decimal | default (1280px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| button.num.swap::outline | decimal | default (1280px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| div.card.tool-card::border | decimal | default (1280px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| button#mode-switch.switch::outline | decimal | keyboard focus (1280px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| button.num.swap::outline | decimal | keyboard focus (1280px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| button#mode-switch.switch::border | decimal | hover (1280px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| button.num.swap::border | decimal | hover (1280px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| span.brand-mark | base11 | default (1280px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| span.brand-mark | base11 | default (1280px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| h2#converter-title | base11 | default (1280px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| button#mode-switch.switch::border | base11 | default (1280px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| span#mode-badge.badge::border | base11 | default (1280px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| div.card.tool-card::border | base11 | default (1280px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| button#mode-switch.switch::border | base11 | keyboard focus (1280px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| button#mode-switch.switch::outline | base11 | keyboard focus (1280px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| button.num.swap::outline | base11 | keyboard focus (1280px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| span#mode-badge.badge::border | base11 | keyboard focus (1280px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| button#mode-switch.switch::border | base11 | hover (1280px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| button.num.swap::border | base11 | hover (1280px) | #c4146f | #fff6e5 | 5.32:1 | PASS |
| h2#counting-title | decimal | default (375px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| h2#tables-title | decimal | default (375px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| h2#calculator-title | decimal | default (375px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| p.hero-note::border | decimal | default (375px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| button.num.swap::border | decimal | default (375px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| div.callout::border | decimal | default (375px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| div.table-wrap::border | decimal | default (375px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| div.calculator::border | decimal | default (375px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| button.num.swap::border | decimal | keyboard focus (375px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| h2#counting-title | base11 | default (375px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| h2#tables-title | base11 | default (375px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| h2#calculator-title | base11 | default (375px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| p.hero-note::border | base11 | default (375px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| button.num.swap::border | base11 | default (375px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| div.callout::border | base11 | default (375px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| div.table-wrap::border | base11 | default (375px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| div.calculator::border | base11 | default (375px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| button.num.swap::border | base11 | keyboard focus (375px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| h2#counting-title | decimal | default (1280px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| h2#tables-title | decimal | default (1280px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| h2#calculator-title | decimal | default (1280px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| p.hero-note::border | decimal | default (1280px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| button.num.swap::border | decimal | default (1280px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| div.callout::border | decimal | default (1280px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| div.table-wrap::border | decimal | default (1280px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| div.calculator::border | decimal | default (1280px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| button.num.swap::border | decimal | keyboard focus (1280px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| h2#counting-title | base11 | default (1280px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| h2#tables-title | base11 | default (1280px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| h2#calculator-title | base11 | default (1280px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| p.hero-note::border | base11 | default (1280px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| button.num.swap::border | base11 | default (1280px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| div.callout::border | base11 | default (1280px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| div.table-wrap::border | base11 | default (1280px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| div.calculator::border | base11 | default (1280px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| button.num.swap::border | base11 | keyboard focus (1280px) | #0b63c9 | #fff6e5 | 5.37:1 | PASS |
| div.symbol | decimal | default (375px) | #0a7a4a | #ffffff | 5.39:1 | PASS |
| span.approx-mark | decimal | default (375px) | #0a7a4a | #ffffff | 5.39:1 | PASS |
| span.approx-mark | decimal | default (375px) | #0a7a4a | #ffffff | 5.39:1 | PASS |
| button | decimal | default (375px) | #ffffff | #0a7a4a | 5.39:1 | PASS |
| button.num.swap::border | decimal | default (375px) | #0a7a4a | #ffffff | 5.39:1 | PASS |
| button::border | decimal | default (375px) | #0a7a4a | #ffffff | 5.39:1 | PASS |
| div.symbol | base11 | default (375px) | #0a7a4a | #ffffff | 5.39:1 | PASS |
| span.approx-mark | base11 | default (375px) | #0a7a4a | #ffffff | 5.39:1 | PASS |
| span.approx-mark | base11 | default (375px) | #0a7a4a | #ffffff | 5.39:1 | PASS |
| button | base11 | default (375px) | #ffffff | #0a7a4a | 5.39:1 | PASS |
| button.num.swap::border | base11 | default (375px) | #0a7a4a | #ffffff | 5.39:1 | PASS |
| button::border | base11 | default (375px) | #0a7a4a | #ffffff | 5.39:1 | PASS |
| div.symbol | decimal | default (1280px) | #0a7a4a | #ffffff | 5.39:1 | PASS |
| span.approx-mark | decimal | default (1280px) | #0a7a4a | #ffffff | 5.39:1 | PASS |
| span.approx-mark | decimal | default (1280px) | #0a7a4a | #ffffff | 5.39:1 | PASS |
| button | decimal | default (1280px) | #ffffff | #0a7a4a | 5.39:1 | PASS |
| button.num.swap::border | decimal | default (1280px) | #0a7a4a | #ffffff | 5.39:1 | PASS |
| button::border | decimal | default (1280px) | #0a7a4a | #ffffff | 5.39:1 | PASS |
| div.symbol | base11 | default (1280px) | #0a7a4a | #ffffff | 5.39:1 | PASS |
| span.approx-mark | base11 | default (1280px) | #0a7a4a | #ffffff | 5.39:1 | PASS |
| span.approx-mark | base11 | default (1280px) | #0a7a4a | #ffffff | 5.39:1 | PASS |
| button | base11 | default (1280px) | #ffffff | #0a7a4a | 5.39:1 | PASS |
| button.num.swap::border | base11 | default (1280px) | #0a7a4a | #ffffff | 5.39:1 | PASS |
| button::border | base11 | default (1280px) | #0a7a4a | #ffffff | 5.39:1 | PASS |
| span.value | decimal | default (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span#conv-b11-value.b11-value | decimal | default (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| button | decimal | default (375px) | #ffffff | #c4146f | 5.71:1 | PASS |
| sub | decimal | default (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span.b11-static.swap::after | decimal | default (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| code.b11-static::after | decimal | default (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span#conv-b11-value.b11-value::after | decimal | default (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span#calc-result.b11-static.swap::after | decimal | default (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| input#conv-dec::border | decimal | default (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| input#conv-b11::border | decimal | default (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| button::border | decimal | default (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| input#conv-dec::border | decimal | keyboard focus (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| input#conv-dec::outline | decimal | keyboard focus (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| button::outline | decimal | keyboard focus (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span#conv-b11-value.b11-value | decimal | keyboard focus (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span#conv-b11-value.b11-value::after | decimal | keyboard focus (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| input#conv-dec::border | decimal | hover (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span#switch-label.switch-label | base11 | default (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span.value | base11 | default (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span#mode-badge.badge | base11 | default (375px) | #ffffff | #c4146f | 5.71:1 | PASS |
| span#conv-b11-value.b11-value | base11 | default (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| button | base11 | default (375px) | #ffffff | #c4146f | 5.71:1 | PASS |
| sub | base11 | default (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| button.num.swap::after | base11 | default (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span.b11-static.swap::after | base11 | default (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| code.b11-static::after | base11 | default (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span#conv-b11-value.b11-value::after | base11 | default (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span#calc-result.b11-static.swap::after | base11 | default (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| input#conv-dec::border | base11 | default (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| input#conv-b11::border | base11 | default (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| button::border | base11 | default (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span#switch-label.switch-label | base11 | keyboard focus (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span.value | base11 | keyboard focus (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| button.num.swap::after | base11 | keyboard focus (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| input#conv-dec::border | base11 | keyboard focus (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| input#conv-dec::outline | base11 | keyboard focus (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| button::outline | base11 | keyboard focus (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span#mode-badge.badge | base11 | keyboard focus (375px) | #ffffff | #c4146f | 5.71:1 | PASS |
| span#conv-b11-value.b11-value | base11 | keyboard focus (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span#conv-b11-value.b11-value::after | base11 | keyboard focus (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span#switch-label.switch-label | base11 | hover (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span.value | base11 | hover (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| button.num.swap::after | base11 | hover (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| input#conv-dec::border | base11 | hover (375px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span.value | decimal | default (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span#conv-b11-value.b11-value | decimal | default (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| button | decimal | default (1280px) | #ffffff | #c4146f | 5.71:1 | PASS |
| sub | decimal | default (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span.b11-static.swap::after | decimal | default (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| code.b11-static::after | decimal | default (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span#conv-b11-value.b11-value::after | decimal | default (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span#calc-result.b11-static.swap::after | decimal | default (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| input#conv-dec::border | decimal | default (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| input#conv-b11::border | decimal | default (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| button::border | decimal | default (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| input#conv-dec::border | decimal | keyboard focus (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| input#conv-dec::outline | decimal | keyboard focus (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| button::outline | decimal | keyboard focus (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span#conv-b11-value.b11-value | decimal | keyboard focus (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span#conv-b11-value.b11-value::after | decimal | keyboard focus (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| input#conv-dec::border | decimal | hover (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span#switch-label.switch-label | base11 | default (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span.value | base11 | default (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span#mode-badge.badge | base11 | default (1280px) | #ffffff | #c4146f | 5.71:1 | PASS |
| span#conv-b11-value.b11-value | base11 | default (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| button | base11 | default (1280px) | #ffffff | #c4146f | 5.71:1 | PASS |
| sub | base11 | default (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| button.num.swap::after | base11 | default (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span.b11-static.swap::after | base11 | default (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| code.b11-static::after | base11 | default (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span#conv-b11-value.b11-value::after | base11 | default (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span#calc-result.b11-static.swap::after | base11 | default (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| input#conv-dec::border | base11 | default (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| input#conv-b11::border | base11 | default (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| button::border | base11 | default (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span#switch-label.switch-label | base11 | keyboard focus (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span.value | base11 | keyboard focus (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| button.num.swap::after | base11 | keyboard focus (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| input#conv-dec::border | base11 | keyboard focus (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| input#conv-dec::outline | base11 | keyboard focus (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| button::outline | base11 | keyboard focus (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span#mode-badge.badge | base11 | keyboard focus (1280px) | #ffffff | #c4146f | 5.71:1 | PASS |
| span#conv-b11-value.b11-value | base11 | keyboard focus (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span#conv-b11-value.b11-value::after | base11 | keyboard focus (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span#switch-label.switch-label | base11 | hover (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| span.value | base11 | hover (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| button.num.swap::after | base11 | hover (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| input#conv-dec::border | base11 | hover (1280px) | #c4146f | #ffffff | 5.71:1 | PASS |
| button | decimal | default (375px) | #ffffff | #0b63c9 | 5.77:1 | PASS |
| button.num.swap::border | decimal | default (375px) | #0b63c9 | #ffffff | 5.77:1 | PASS |
| input#calc-expression::border | decimal | default (375px) | #0b63c9 | #ffffff | 5.77:1 | PASS |
| button::border | decimal | default (375px) | #0b63c9 | #ffffff | 5.77:1 | PASS |
| button | decimal | keyboard focus (375px) | #ffffff | #0b63c9 | 5.77:1 | PASS |
| button::border | decimal | keyboard focus (375px) | #0b63c9 | #ffffff | 5.77:1 | PASS |
| button | decimal | hover (375px) | #ffffff | #0b63c9 | 5.77:1 | PASS |
| button::border | decimal | hover (375px) | #0b63c9 | #ffffff | 5.77:1 | PASS |
| button | decimal | active/pressed (375px) | #ffffff | #0b63c9 | 5.77:1 | PASS |
| button::border | decimal | active/pressed (375px) | #0b63c9 | #ffffff | 5.77:1 | PASS |
| button | base11 | default (375px) | #ffffff | #0b63c9 | 5.77:1 | PASS |
| button.num.swap::border | base11 | default (375px) | #0b63c9 | #ffffff | 5.77:1 | PASS |
| input#calc-expression::border | base11 | default (375px) | #0b63c9 | #ffffff | 5.77:1 | PASS |
| button::border | base11 | default (375px) | #0b63c9 | #ffffff | 5.77:1 | PASS |
| button | base11 | keyboard focus (375px) | #ffffff | #0b63c9 | 5.77:1 | PASS |
| button::border | base11 | keyboard focus (375px) | #0b63c9 | #ffffff | 5.77:1 | PASS |
| button | base11 | hover (375px) | #ffffff | #0b63c9 | 5.77:1 | PASS |
| button::border | base11 | hover (375px) | #0b63c9 | #ffffff | 5.77:1 | PASS |
| button | base11 | active/pressed (375px) | #ffffff | #0b63c9 | 5.77:1 | PASS |
| button::border | base11 | active/pressed (375px) | #0b63c9 | #ffffff | 5.77:1 | PASS |
| button | decimal | default (1280px) | #ffffff | #0b63c9 | 5.77:1 | PASS |
| button.num.swap::border | decimal | default (1280px) | #0b63c9 | #ffffff | 5.77:1 | PASS |
| input#calc-expression::border | decimal | default (1280px) | #0b63c9 | #ffffff | 5.77:1 | PASS |
| button::border | decimal | default (1280px) | #0b63c9 | #ffffff | 5.77:1 | PASS |
| button | decimal | keyboard focus (1280px) | #ffffff | #0b63c9 | 5.77:1 | PASS |
| button::border | decimal | keyboard focus (1280px) | #0b63c9 | #ffffff | 5.77:1 | PASS |
| button | decimal | hover (1280px) | #ffffff | #0b63c9 | 5.77:1 | PASS |
| button::border | decimal | hover (1280px) | #0b63c9 | #ffffff | 5.77:1 | PASS |
| button | base11 | default (1280px) | #ffffff | #0b63c9 | 5.77:1 | PASS |
| button.num.swap::border | base11 | default (1280px) | #0b63c9 | #ffffff | 5.77:1 | PASS |
| input#calc-expression::border | base11 | default (1280px) | #0b63c9 | #ffffff | 5.77:1 | PASS |
| button::border | base11 | default (1280px) | #0b63c9 | #ffffff | 5.77:1 | PASS |
| button | base11 | keyboard focus (1280px) | #ffffff | #0b63c9 | 5.77:1 | PASS |
| button::border | base11 | keyboard focus (1280px) | #0b63c9 | #ffffff | 5.77:1 | PASS |
| button | base11 | hover (1280px) | #ffffff | #0b63c9 | 5.77:1 | PASS |
| button::border | base11 | hover (1280px) | #0b63c9 | #ffffff | 5.77:1 | PASS |
| span.value | base11 | tap-to-reveal (375px) | #2b2255 | #f9e7f1 | 12.16:1 | PASS |
| small | decimal | default (375px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| p.kicker | decimal | default (375px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| h1#hero-title | decimal | default (375px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| p | decimal | default (375px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| em | decimal | default (375px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| p.hero-demo | decimal | default (375px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| span.demo-note | decimal | default (375px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| p.section-intro | decimal | default (375px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| p.caption | decimal | default (375px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| h2#why-title | decimal | default (375px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| h2#about-title | decimal | default (375px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| button#mode-switch.switch::border | decimal | default (375px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| button.num.swap::border | decimal | default (375px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| span#mode-badge.badge::border | decimal | default (375px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| span.badge.grid-badge::border | decimal | default (375px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| button#mode-switch.switch::border | decimal | keyboard focus (375px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| span#mode-badge.badge::border | decimal | keyboard focus (375px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| p#reveal-note.reveal-note | decimal | tap-to-reveal note (375px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| small | base11 | default (375px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| p.kicker | base11 | default (375px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| h1#hero-title | base11 | default (375px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| p | base11 | default (375px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| em | base11 | default (375px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| p.hero-demo | base11 | default (375px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| span.demo-note | base11 | default (375px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| p.section-intro | base11 | default (375px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| p.caption | base11 | default (375px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| h2#why-title | base11 | default (375px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| h2#about-title | base11 | default (375px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| button.num.swap::border | base11 | default (375px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| span.badge.grid-badge::border | base11 | default (375px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| p#reveal-note.reveal-note | base11 | tap-to-reveal note (375px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| small | decimal | default (1280px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| p.kicker | decimal | default (1280px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| h1#hero-title | decimal | default (1280px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| p | decimal | default (1280px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| em | decimal | default (1280px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| p.hero-demo | decimal | default (1280px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| span.demo-note | decimal | default (1280px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| p.section-intro | decimal | default (1280px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| p.caption | decimal | default (1280px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| h2#why-title | decimal | default (1280px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| h2#about-title | decimal | default (1280px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| button#mode-switch.switch::border | decimal | default (1280px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| button.num.swap::border | decimal | default (1280px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| span#mode-badge.badge::border | decimal | default (1280px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| span.badge.grid-badge::border | decimal | default (1280px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| button#mode-switch.switch::border | decimal | keyboard focus (1280px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| span#mode-badge.badge::border | decimal | keyboard focus (1280px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| small | base11 | default (1280px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| p.kicker | base11 | default (1280px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| h1#hero-title | base11 | default (1280px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| p | base11 | default (1280px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| em | base11 | default (1280px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| p.hero-demo | base11 | default (1280px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| span.demo-note | base11 | default (1280px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| p.section-intro | base11 | default (1280px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| p.caption | base11 | default (1280px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| h2#why-title | base11 | default (1280px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| h2#about-title | base11 | default (1280px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| button.num.swap::border | base11 | default (1280px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| span.badge.grid-badge::border | base11 | default (1280px) | #2b2255 | #fff6e5 | 13.38:1 | PASS |
| a.skip-link | decimal | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| span#switch-label.switch-label | decimal | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| span.value | decimal | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| strong | decimal | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| p.hero-note | decimal | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| span#mode-badge.badge | decimal | default (375px) | #ffffff | #2b2255 | 14.36:1 | PASS |
| strong | decimal | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| span | decimal | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| span.badge.grid-badge | decimal | default (375px) | #ffffff | #2b2255 | 14.36:1 | PASS |
| th | decimal | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| h3 | decimal | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| p.equation-main | decimal | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| code | decimal | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| code.b11-static | decimal | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| p.card-note | decimal | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| div.constant-label | decimal | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| div.constant-unit | decimal | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| p | decimal | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| sup | decimal | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| span.mode-dec | decimal | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| li | decimal | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| label | decimal | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| p.tool-output | decimal | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| output#conv-dec-value | decimal | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| button.key-wide | decimal | default (375px) | #ffffff | #2b2255 | 14.36:1 | PASS |
| p.calc-result-line | decimal | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| span#calc-result-dec.calc-dec | decimal | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| input#conv-b11::placeholder | decimal | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| button.key-wide::border | decimal | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| span#switch-label.switch-label | decimal | keyboard focus (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| span.value | decimal | keyboard focus (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| span#mode-badge.badge | decimal | keyboard focus (375px) | #ffffff | #2b2255 | 14.36:1 | PASS |
| span#switch-label.switch-label | decimal | hover (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| span.value | decimal | hover (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| button.key-wide | decimal | disabled key simulated (375px) | #ffffff | #2b2255 | 14.36:1 | PASS |
| button.key-wide::border | decimal | disabled key simulated (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| a.skip-link | base11 | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| strong | base11 | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| p.hero-note | base11 | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| span.value | base11 | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| strong | base11 | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| span | base11 | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| span.badge.grid-badge | base11 | default (375px) | #ffffff | #2b2255 | 14.36:1 | PASS |
| th | base11 | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| h3 | base11 | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| p.equation-main | base11 | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| code | base11 | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| code.b11-static | base11 | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| p.card-note | base11 | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| div.constant-label | base11 | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| div.constant-unit | base11 | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| p | base11 | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| sup | base11 | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| span.mode-b11 | base11 | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| li | base11 | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| label | base11 | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| p.tool-output | base11 | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| output#conv-dec-value | base11 | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| button.key-wide | base11 | default (375px) | #ffffff | #2b2255 | 14.36:1 | PASS |
| p.calc-result-line | base11 | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| span#calc-result-dec.calc-dec | base11 | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| input#conv-b11::placeholder | base11 | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| button.key-wide::border | base11 | default (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| button.key-wide | base11 | disabled key simulated (375px) | #ffffff | #2b2255 | 14.36:1 | PASS |
| button.key-wide::border | base11 | disabled key simulated (375px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| a.skip-link | decimal | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| span#switch-label.switch-label | decimal | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| span.value | decimal | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| strong | decimal | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| p.hero-note | decimal | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| span#mode-badge.badge | decimal | default (1280px) | #ffffff | #2b2255 | 14.36:1 | PASS |
| span | decimal | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| span.badge.grid-badge | decimal | default (1280px) | #ffffff | #2b2255 | 14.36:1 | PASS |
| th | decimal | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| h3 | decimal | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| p.equation-main | decimal | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| code | decimal | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| code.b11-static | decimal | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| p.card-note | decimal | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| div.constant-label | decimal | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| div.constant-unit | decimal | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| p | decimal | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| sup | decimal | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| span.mode-dec | decimal | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| li | decimal | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| label | decimal | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| p.tool-output | decimal | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| output#conv-dec-value | decimal | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| button.key-wide | decimal | default (1280px) | #ffffff | #2b2255 | 14.36:1 | PASS |
| p.calc-result-line | decimal | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| span#calc-result-dec.calc-dec | decimal | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| input#conv-b11::placeholder | decimal | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| button.key-wide::border | decimal | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| span#switch-label.switch-label | decimal | keyboard focus (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| span.value | decimal | keyboard focus (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| span#mode-badge.badge | decimal | keyboard focus (1280px) | #ffffff | #2b2255 | 14.36:1 | PASS |
| span#switch-label.switch-label | decimal | hover (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| span.value | decimal | hover (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| a.skip-link | base11 | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| strong | base11 | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| p.hero-note | base11 | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| span.value | base11 | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| span | base11 | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| span.badge.grid-badge | base11 | default (1280px) | #ffffff | #2b2255 | 14.36:1 | PASS |
| th | base11 | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| h3 | base11 | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| p.equation-main | base11 | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| code | base11 | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| code.b11-static | base11 | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| p.card-note | base11 | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| div.constant-label | base11 | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| div.constant-unit | base11 | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| p | base11 | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| sup | base11 | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| span.mode-b11 | base11 | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| li | base11 | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| label | base11 | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| p.tool-output | base11 | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| output#conv-dec-value | base11 | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| button.key-wide | base11 | default (1280px) | #ffffff | #2b2255 | 14.36:1 | PASS |
| p.calc-result-line | base11 | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| span#calc-result-dec.calc-dec | base11 | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| input#conv-b11::placeholder | base11 | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |
| button.key-wide::border | base11 | default (1280px) | #2b2255 | #ffffff | 14.36:1 | PASS |

