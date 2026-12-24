# Rendered contrast audit

Measured on the real rendered page at 375px and 1280px in Decimal and Base 11 modes with Playwright Chromium, walking ancestor backgrounds and blending transparency/gradients.

- Checks: 454, failures: 0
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
