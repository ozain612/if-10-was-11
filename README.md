# If 10 Was 11

A one-page, dependency-free site about base 11: add a digit after 9, then `10` means eleven and `v + 1 = 10`. The arithmetic never changes; the notation does.

Live: https://if-10-was-11.vercel.app  
Source: https://github.com/ozain612/if-10-was-11

## Run it

Open `index.html` directly in a browser. There is no build step, no framework, no CDN and no network access from the page.

```sh
npm test
npm run generate
```

`npm test` runs exact BigInt cross-checks. `npm run generate` rebuilds `data.js` from the generator. `tools/make-page.js` regenerates the static HTML after data changes; it is a dev tool only.

## What is here

- A global Decimal / Base 11 switch with shareable `#decimal` and `#base11` hashes.
- Counting and a multiplication table with color, subscripts, badges and tap-to-reveal numbers.
- Equations, constants and fun facts generated with exact arithmetic.
- A two-way converter and a calculator using rational BigInts, with truncation and no floating point.
- Light/dark themes, reduced-motion support, focusable numbers and screen-reader labels.

## Screenshots

![Mobile decimal](docs/mobile-decimal.png)

![Mobile base 11](docs/mobile-base11.png)

![Desktop](docs/desktop.png)

## License

MIT. See `LICENSE`.
