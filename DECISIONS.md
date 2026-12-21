# Decisions

- Symbol for ten is `v` from `core.js` everywhere; requirement, no alternative considered.
- Base-11 engine uses BigInt rational pairs; required so conversion is exact and no displayed value uses floating point.
- M1 tests use a separate naive BigInt implementation in `tests/reference.js` (repeated division) to cross-check core formatting, per build guide.
- Irrational reference strings are high-precision decimal literals (44 digits) used by the generator; `formatBase11(..., {approx:true})` truncates to 8 base-11 digits.
- G mantissa is checked by first 6 base-11 digits as the guide specifies, not full value.
- Dense grid convention (M2): counting grid and multiplication table use a visible "Base 11" badge next to their captions plus accent color on cells, not per-cell subscripts; documented allowance in section 5.
- Global switch default: first load is Decimal unless the URL hash asks for base11; stored only in URL hash (`#base11`/`#decimal`) so links are shareable and no localStorage is needed (section 6).
- No other bases, accounts, sound, symbol picker, spoken names, or prose rewriting: explicitly out of scope.
- Decimal strings containing commas (e.g. 299,792,458) display with separators, but parser accepts only digits/point/sign; separators are stripped before parsing in the UI only.
- `≈` is shown as a small prefix in HTML around approximate values; underlying string remains exactly the tested 8 digits.
- Irrationals are displayed as truncated approximations with `≈`; repeating rationals get `…` with a tap/hover note. This follows the display rules literally.
- Converter accepts ASCII `-` and Unicode minus on input; display always uses Unicode minus.
- Full-precision irrational constants in `data.js` use the guide's decimal strings; no JS Math functions are used to compute displayed values.
- Calculator will implement an explicit recursive-descent parser over rational values (no eval): smallest safe way to get precedence, parentheses, `v`, negatives and clear division-by-zero errors.
- Browser verification via Playwright is best-effort: if no browser is installed or install fails, fallback is static checks and honest reporting.
- OG image generation via SVG source first; convert to PNG with any available tool; if none, SVG remains and REPORT explains.
- Deploy: Vercel default `*.vercel.app` domain only; custom domain deferred. If CLI not logged in, do not ask; write DEPLOY.md with exact steps.
- GitHub repo creation: attempt with `gh` after first milestone; if unavailable/unauthenticated, write exact commands in DEPLOY.md and say so in REPORT.
