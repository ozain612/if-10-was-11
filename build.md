# BUILD GUIDE: "If 10 Was 11" (full version, one unattended run)

You are Claude Code. Build this entire project, start to finish, in one run, with nobody available to answer questions. Read this whole file before writing any code.

If the `ponytail` plugin is installed, use it on every run.

---

## 0. How to run (autonomy rules)

1. **Never stop to ask questions.** When something is ambiguous, pick the option that best fits the goal in section 1, write the decision and one-line reason into `DECISIONS.md`, and continue.
2. **Work in the order of section 9.** After each milestone: run `node tests/run.js`, fix failures, then `git commit` with a clear message. Tick the milestone in `PROGRESS.md`.
3. **Do not skip a failing check by weakening it.** A test, number or requirement may only be changed if it is provably wrong, and the change must be recorded in `DECISIONS.md`.
4. **Be honest at the end.** `REPORT.md` must list what was verified (with the command or method used), what could not be verified, and anything unfinished. Never write "done" for something you did not check.
5. **Dev-only tooling is allowed** (Playwright, ImageMagick, Python, etc. inside `tools/` or via `npx`), but **the site itself must run with zero dependencies and no build step** (see section 3). Nothing in `tools/` may be required to open or deploy the site.
6. **No secrets, no paid services, no analytics, no external network requests from the site** (system fonts only).
7. If a tool you need is missing and cannot be installed, use a fallback, log it in `DECISIONS.md`, and keep going.

## 0.5 Resume and checkpoint protocol (the run may be interrupted at any time)

**On every start, before doing anything else:**

1. Check whether `PROGRESS.md` exists.
   - **No:** fresh start. Create it from the template below, `git init`, begin at M1.
   - **Yes:** this is a resume. Read `PROGRESS.md`, `DECISIONS.md` and `git log --oneline`, run `node tests/run.js`, and confirm the last ticked milestone still passes. Then continue from "Next step". Never redo a finished milestone unless its tests fail. Never delete or rewrite `PROGRESS.md` history; only append and tick.
2. If files exist that `PROGRESS.md` does not mention (work in progress when the run stopped), inspect them, finish or fix them, and then record them.

**Checkpoints:**

- Update `PROGRESS.md` at the end of every milestone **and** after every meaningful file inside a milestone (a new test section passing, `data.js` generated, the calculator working). Losing at most a few minutes of work on interruption is the goal.
- At the end of each milestone: tests pass, `PROGRESS.md` ticked with a 2 to 5 line summary and an exact "Next step", `git commit`, and push (section 10) once the remote exists.
- If the same failure survives 3 honest fix attempts, log it under "Problems log", make the smallest safe change that keeps every number correct (drop the failing nice-to-have rather than ship a wrong number), and move on. A missing feature is always better than a wrong number.

**`PROGRESS.md` template:**

```
# Progress
Last updated: <timestamp>
Status: <not started | in progress | done>

## Milestones
- [ ] M1 conversion core
- [ ] M2 counting page
- [ ] M3 equations, constants, fun-fact cards
- [ ] M4 global switch, converter, calculator
- [ ] M5 polish
- [ ] M6 ship (README, deploy, GitHub)

## In progress
<file or step currently being worked on>

## Next step
<exact first action when resuming>

## Problems log
- <what failed, what was tried, what was done instead>
```

## 1. Goal

What if "10" were the 11th number? Add a new symbol after 9; then "10" means eleven and "100" means 121. This is **base 11**. The math is identical; only how we write numbers changes.

**Point of the site:** we live inside a standard humans invented, and even when it is easy to see it is arbitrary, it is surprisingly hard to change.

- A visitor should have a "wait, it's all still true?" moment within **10 seconds**, then want to play with it.
- Audience: curious people, students, puzzle lovers.
- Success: someone understands base 11 without reading an explanation, and shares the link.

## 2. Scope: this is the full version

There is no "V1 vs later". Everything below ships in this run. Not included: other bases, accounts, sound, a symbol picker, spoken names for numbers, and changing normal prose.

Single page with these sections, in order:

1. **Hero + global switch** (Decimal ⇄ Base 11) that rewrites every number in the equations, tables and constants live. It must not touch normal prose, except **one hand-tagged demo sentence** in the hero (e.g. "I have 10 apples" flipping to "I have v apples" with a clear note).
2. **Counting:** 0, 1, … 9, v, 10, 11, … up to at least `22₁₁` (twenty-four decimal is fine), with callouts "100₁₁ = 121" and "1000₁₁ = 1331". Include a **multiplication table** 1–v by 1–v in base 11.
3. **Equations gallery**, each shown side by side in both systems (use the numbers given, and let the generator compute the rest):
   - Pythagoras: 3² + 4² = 5² becomes 9 + 15 = 23.
   - F = ma with m = 2, a = 5: F = 10 in decimal becomes **v** in base 11.
   - Quadratic formula on x² − 14x + 40 = 0 (roots 4 and 10): in base 11 it reads x² − 13x + 37 = 0 with roots 4 and v. The *form* of the formula never changes.
   - E = mc² with m = 1 and c = 299,792,458.
   - Area of a circle with r = 3.
   - **Euler's identity:** e^(iπ) + 1 = 0. The 0 and 1 do not change at all, the nicest surprise. Add a note: π and e themselves *do* get new digits.
4. **Constants:** speed of light, g (9.80665), G (6.6743 × 10⁻¹¹), π, e, golden ratio, √2.
5. **Fun-fact cards:**
   - **Scientific notation uses powers of eleven.** G ≈ 6.6743 × 10⁻¹¹ becomes about 1.80517 × 10^−v. Explain in one line: "the exponent counts factors of eleven, not ten". This is the hardest card; give it the clearest explanation.
   - **Fractions repeat differently.** One tenth is 0.1111… in base 11; one eleventh is just 0.1; one third is 0.3737…. Write fractions in words ("one tenth", "one eleventh"), never as a bare "1/10".
6. **Converter** (decimal ⇄ base 11, integers and fractions, live, two-way) and a **calculator** (keys 0–9, v, + − × ÷, =, clear, backspace).
7. Short "why this matters" paragraph and an about section, including the honest note: *base 11 ("undecimal") already exists as a mathematical idea; this project is a playful take on making people feel how arbitrary our number system is.*

## 3. Hard constraints

- Plain **HTML + CSS + JavaScript**. No framework, no libraries, no bundler, no build step, no CDN, no web fonts. Opening `index.html` directly from disk (file://) must work, so **do not use ES modules**; use classic `<script src>` files.
- Files (create exactly this structure, extras allowed in `tools/`, `tests/`, docs):
  ```
  index.html  style.css  core.js  data.js  script.js
  favicon.svg  og.png
  vercel.json  README.md  LICENSE (MIT)  package.json
  DECISIONS.md  PROGRESS.md  REPORT.md  DEPLOY.md
  tests/run.js  tests/reference.js
  tools/generate-data.js  tools/make-og.js (best effort)
  ```
- `core.js` is the conversion engine, written so the same file works in the browser (attaches to `globalThis.Base11`) and in Node (`module.exports`). `package.json` must have `"scripts": {"test": "node tests/run.js", "generate": "node tools/generate-data.js"}` and no dependencies.
- **The symbol for ten lives in one constant** (`TEN_SYMBOL = "v"`) in `core.js`. Everything (parser, formatter, keypad, data, tests) derives from it. Keep `v` as the working symbol; do not switch it.

## 4. Correctness rules (most important section)

Two kinds of numbers, two rules:

- **Gallery, equations, constants, tables: precomputed.** `tools/generate-data.js` computes them with exact arithmetic (BigInt rationals) and writes `data.js`. The page only looks them up and inserts the strings; it never converts them itself.
- **Converter and calculator: computed at runtime** with BigInt rationals (numerator/denominator). **Never use floating point (`Number`, `parseFloat`, `toString(11)`) for any value shown on the site.** Decimal input like `0.1` must become exactly 1/10. Any value that exists both precomputed and at runtime must produce the identical string.

**Display rules:**

- **Truncate, never round.** Non-terminating values are truncated at **8 base-11 fractional digits**.
- Irrational constants (π, e, golden ratio, √2) and values that are non-terminating in base 11 but exact in decimal (g = 9.80665) show 8 digits with "≈".
- Rational repeating values (1/3, 0.1, …) show the digits and "…" (e.g. 0.373737…), and a tap/hover note says it repeats. Terminating values are shown exactly with no "≈".
- Use high-precision decimal strings (≥ 50 digits) for π, e, φ, √2 in the generator. √2 and φ can also be computed exactly with integer square roots.
- Negative numbers use "−" (U+2212) for display, "-" accepted on input.
- Parser accepts digits `0–9`, `v`/`V`, optional sign, optional single point. Reject everything else with a clear message, never a silent wrong number.

## 5. Never leave a number ambiguous

"10" can mean ten or eleven. Therefore:

- Every base-11 number is shown with a **distinct color AND a small subscript** (`10₁₁`), never color alone.
- The subscript is the base written in **decimal**. Explain this once, near the hero: "the little 11 means *base eleven*, written in ordinary decimal".
- Dense grids (counting grid, multiplication table) may use one prominent "Base 11" badge adjacent to the caption, plus the base color on every cell, instead of a subscript on every cell. Record this in `DECISIONS.md`.
- **Tap/click/keyboard-focus on any number reveals its other form** (base 11 shows its decimal, and vice versa). Must be keyboard accessible (focusable, Enter/Space, Escape closes) and work on touch.
- Screen readers: base-11 numbers get an `aria-label` that reads digits one by one and states the base, e.g. "one, zero, base eleven". Never let it read as "ten".

## 6. Global switch

- Implementation hint: each number is an element carrying both strings (`data-dec`, `data-b11`); the switch sets one attribute on `<html>` and swaps text.
- State is reflected in the URL hash (`#base11` / `#decimal`) so a link can open in either mode, and responds to `hashchange`. Default is Decimal on first load, with a prompt-style hero that invites the flip.
- Must be a real accessible control (button or `role="switch"`, labelled, visible focus).
- Respect `prefers-reduced-motion`: no digit-rolling animation when set.

## 7. Design brief

Distinctive, not a template. Mobile first (test at 375px width, no horizontal page scroll; wide tables scroll inside their own container). Support light and dark via `prefers-color-scheme`. System font stack only. Decimal numbers use a calm neutral ink; base-11 numbers use one confident accent color plus the subscript, in both themes, with WCAG AA contrast (4.5:1 for text). The flip from decimal to base 11 should feel like the page "changing language". Large tap targets (≥ 44px) for the keypad and switch. Fast: total payload small, no layout shift.

Meta tags: title, description, theme-color, favicon, Open Graph and Twitter card (`summary_large_image`) with `og.png` (1200×630). Share image idea: "10 + 1 = 11 → 11 + 1 = 12" teaser with the `10₁₁` styling. Generate `og.png` with any available tool (headless browser screenshot of an HTML/SVG file, ImageMagick, Python PIL). If none is available, write the SVG source and log it in `REPORT.md`.

## 8. Tests (must pass before the end)

`tests/reference.js` contains a deliberately separate, naive implementation (plain repeated division / long multiplication with BigInt), used to cross-check `core.js` and `data.js`. `tests/run.js` uses only Node built-ins and prints a clear pass/fail summary with a nonzero exit code on failure.

1. **Round trip:** for n from 0 to 100,000, `n → base 11 → n`. Also negatives and a few huge BigInts.
2. **Reference table** (decimal → base 11; non-terminating values truncated at 8 digits):

   | Decimal | Base 11 |
   |---|---|
   | 11 | 10 |
   | 12 | 11 |
   | 100 | 91 |
   | 121 | 100 |
   | 1000 | 82v |
   | 2026 | 1582 |
   | 299,792,458 | 144252569 |
   | 9.80665 (g) | 9.89671875 |
   | π | 3.16150702 |
   | e | 2.79v04008 |
   | golden ratio | 1.68866vv0 |
   | √2 | 1.46135565 |
   | 0.1 | 0.111111… |
   | one third | 0.373737… |
   | one eleventh | 0.1 |
   | G mantissa (6.6743 × 10⁻¹¹ = m × 11^−v) | 1.80517 (first 6 digits) |

3. **Equation values:** 9 + 15 = 23; 10 → v; x² − 13x + 37 = 0 with roots 4 and v; every equation in `data.js` re-derived through `reference.js`.
4. **`data.js` integrity:** every entry's base-11 string equals the reference conversion of its decimal source, truncation/“≈” flags are correct, no entry is missing a decimal counterpart.
5. **Runtime vs precomputed:** converter and calculator functions return exactly the `data.js` strings for the same inputs.
6. **Calculator:** precedence (2 + 3 × 4), parentheses if supported, v digit, negatives, division giving repeating results, **division by zero returns a clear error**, `v + 1 = 10`, `10 × 10 = 100`, `v × v = 91`.
7. **Parser edge cases:** zero, `-0`, empty input, lone `.`, multiple points, invalid characters, uppercase `V`, leading/trailing spaces.
8. **HTML consistency:** parse `index.html` (regex is fine) and fail if any element with `data-dec` / `data-b11` has a base-11 value that does not match its decimal one; fail if ids are duplicated; fail if an image lacks `alt`.
9. **No forbidden APIs on the site:** grep `core.js`, `script.js`, `data.js` for `toString(11)`, `parseFloat`, `parseInt(…, 11)`, `Math.` used for displayed values; fail if found (log any justified exception).

If a headless browser (e.g. Playwright via `npx`) can be installed, additionally: load the page at 375×812, assert no horizontal overflow, flip the switch, open the tap-to-reveal, type `v+1` on the calculator and assert `10`; save screenshots under `docs/`. If a browser is not available, say so in `REPORT.md` and list what remains unverified visually.

## 9. Milestones (do in order; each ends deployable)

1. **M1: conversion core.** `core.js` (rationals, integer + fraction conversion, parser, formatter, truncation/repeat detection), `tests/reference.js`, `tests/run.js` sections 1, 2, 7. Git init, `.gitignore`, LICENSE (MIT, copyright holder "Omar Zain Hassan"), `package.json`.
2. **M2: counting page** and the multiplication table; base styling, light/dark, the ambiguity system (color, subscript, badge, tap-to-reveal, aria-labels).
3. **M3: equations, constants and fun-fact cards.** `tools/generate-data.js` → `data.js`; tests 3, 4 and 8.
4. **M4: global switch** (with URL hash), hero demo sentence, **converter and calculator**; tests 5, 6.
5. **M5: polish.** Responsive check, accessibility pass (focus order, contrast, labels, reduced motion), meta tags, `favicon.svg`, `og.png`, performance pass (no blocking, small files), about/why text, `<noscript>` message ("this page needs JavaScript to show its numbers"), test 9 and all browser checks that are possible.
6. **M6: ship.** README (what it is, live link, how to run: open `index.html`, `npm test`, `npm run generate`; screenshots from `docs/` if available; MIT). Deploy (section 10). A short demo GIF is **best effort**; skip if tools are missing and log it.

## 10. Deploy: Vercel default domain only

Custom domain `if10was11.com` is **deferred**; do not configure it.

1. `vercel.json`: static site, `cleanUrls`, sensible cache headers (long cache for `og.png`/`favicon.svg`, short for HTML), basic security headers (`X-Content-Type-Options`, `Referrer-Policy`). No build command, output directory is the repo root.
2. Check whether the Vercel CLI is available and logged in (`vercel whoami`; `npx vercel whoami` if needed).
   - **Logged in:** run `vercel --prod --yes`, record the resulting `*.vercel.app` URL.
   - Then put the real absolute URL into `og:url`, `og:image`, `twitter:image` and `README.md`, commit, redeploy once, and confirm the deployed page loads (`curl` or `fetch` returning 200 and containing the title).
   - **Not logged in or CLI unavailable:** do **not** wait or ask. Use the placeholder `https://YOUR-SITE.vercel.app` in meta tags, write exact steps to `DEPLOY.md` (login, deploy, then the one find-and-replace for the URL, redeploy), and say so at the top of `REPORT.md`.
3. GitHub: the owner has already connected GitHub, so **create the repo yourself**. Run `gh auth status` to confirm, then `gh repo create if-10-was-11 --public --source=. --remote=origin --push` (if that name is taken, use `if-10-was-11-site` and log it). Push `main` after every milestone commit from M1 onward, so progress is safe even if the run is interrupted. Only if `gh` is genuinely unavailable or fails, write the exact commands to `DEPLOY.md` and say so in `REPORT.md`. Make sure no secrets or large junk are committed (a `.gitignore` for `node_modules`, `.vercel`, OS files).
4. Optional once both are working: link the Vercel project to the GitHub repo (`vercel git connect`) so future pushes auto-deploy. Log the result either way.

## 11. Definition of done (self-verify each, report truthfully)

- [ ] `node tests/run.js` passes, and the output is pasted into `REPORT.md`.
- [ ] Every number on the page comes from tested data or tested runtime code, and is labeled with color + subscript (or the documented grid badge).
- [ ] The global switch works, the hash works, and reduced motion is respected.
- [ ] Tap-to-reveal works by mouse, touch and keyboard; screen-reader labels exist.
- [ ] No horizontal scroll at 375px; contrast is AA in both themes (state how you checked).
- [ ] Opens correctly from `file://` with no network.
- [ ] Deployed to Vercel and loading, OR `DEPLOY.md` contains the exact steps and `REPORT.md` says deployment was not done.
- [ ] The public GitHub repo exists, `main` is pushed, and its URL is in `README.md` and `REPORT.md`.
- [ ] Repo contains README, LICENSE, DECISIONS, PROGRESS, REPORT, DEPLOY.
- [ ] A stranger who has never heard of base 11 would understand the point within a minute (judge honestly; list what you'd improve).

## 12. Final output

End the run by printing a short summary: what was built, the live URL (or "not deployed"), test results, and the top 3 things the owner should check by hand in the morning. The same content goes at the top of `REPORT.md`.
