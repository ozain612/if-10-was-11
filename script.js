(function () {
  const root = document.documentElement;
  const switchButton = document.getElementById("mode-switch");
  const switchLabel = document.getElementById("switch-label");
  const badge = document.getElementById("mode-badge");
  const note = document.getElementById("reveal-note");
  const core = globalThis.Base11;
  const TEN = (core && core.TEN_SYMBOL) || "v";
  const names = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
  const nums = Array.from(document.querySelectorAll(".num, .b11-static[data-dec][data-b11]"));

  function mode() { return root.dataset.mode === "base11" ? "base11" : "decimal"; }

  function revealTarget(el) {
    const inBase11 = el.classList.contains("b11-static") ? true : mode() === "base11";
    if (el.dataset.revealed === "true") return inBase11 ? "decimal" : "base11";
    return inBase11 ? "base11" : "decimal";
  }

  function displayFor(el, target) {
    return target === "base11" ? el.dataset.b11 : (el.dataset.decDisplay || el.dataset.dec);
  }

  function labelFor(value, target, el) {
    const clean = String(value).replace(/,/g, "");
    const spoken = Array.from(clean, function (ch) {
      if (ch === "-" || ch === "\u2212") return "minus";
      if (ch === ".") return "point";
      const idx = ch === TEN || ch === TEN.toUpperCase() ? 10 : Number(ch);
      return Number.isInteger(idx) ? names[idx] : ch;
    });
    const prefix = el && el.dataset.approx === "true" && target === "base11" ? "approximately, " : "";
    return prefix + spoken.join(", ") + ", " + (target === "base11" ? "base eleven" : "decimal");
  }

  function render(el, animate) {
    const target = revealTarget(el);
    const value = displayFor(el, target);
    const valueEl = el.querySelector(".value");
    if (!valueEl) return;
    if (animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.remove("swap");
      void el.offsetWidth;
      el.classList.add("swap");
    }
    valueEl.textContent = value;
    el.setAttribute("aria-label", labelFor(value, target, el));
    if (el.dataset.note) el.title = el.dataset.revealed === "true" ? el.dataset.note : el.dataset.note;
  }

  function renderAll(animate) { nums.forEach(function (el) { render(el, animate); }); }

  function setMode(next) {
    root.dataset.mode = next;
    nums.forEach(function (el) { el.dataset.revealed = "false"; el.classList.remove("revealed"); });
    const on = next === "base11";
    if (switchButton) {
      switchButton.setAttribute("aria-checked", String(on));
      switchButton.setAttribute("aria-label", on ? "Show numbers in decimal" : "Show numbers in base 11");
    }
    if (switchLabel) switchLabel.textContent = on ? "Base 11" : "Decimal";
    if (badge) badge.textContent = on ? "Base 11" : "Decimal";
    renderAll(true);
  }

  function syncHash() {
    const next = location.hash === "#base11" ? "base11" : "decimal";
    setMode(next);
  }

  if (switchButton) switchButton.addEventListener("click", function () {
    const next = mode() === "base11" ? "decimal" : "base11";
    history.replaceState(null, "", "#" + next);
    setMode(next);
  });
  window.addEventListener("hashchange", syncHash);

  nums.forEach(function (el) {
    if (!el.hasAttribute("tabindex") && el.tagName !== "BUTTON") el.tabIndex = 0;
    el.addEventListener("click", function () {
      const revealed = el.dataset.revealed === "true";
      nums.forEach(function (other) { other.dataset.revealed = "false"; other.classList.remove("revealed"); });
      el.dataset.revealed = String(!revealed);
      el.classList.toggle("revealed", !revealed);
      if (note) note.textContent = revealed ? "" : (el.dataset.note || "Other form shown. Press Escape to close.");
      renderAll(false);
    });
    el.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); el.click(); }
      if (event.key === "Escape") {
        el.dataset.revealed = "false";
        el.classList.remove("revealed");
        if (note) note.textContent = "";
        renderAll(false);
      }
    });
    el.addEventListener("blur", function () {
      if (el.dataset.revealed === "true") {
        el.dataset.revealed = "false";
        el.classList.remove("revealed");
        if (note) note.textContent = "";
        renderAll(false);
      }
    });
  });

  const decInput = document.getElementById("conv-dec");
  const b11Input = document.getElementById("conv-b11");
  const decOutput = document.getElementById("conv-dec-value");
  const b11Output = document.getElementById("conv-b11-value");
  const convError = document.getElementById("conv-error");

  function decimalText(value, repeats) { return core.formatDecimal(value, 12) + (repeats ? "\u2026" : ""); }
  function updateConverter(source) {
    if (!convError) return;
    convError.textContent = "";
    const raw = source === "dec" ? decInput.value.trim() : b11Input.value.trim();
    if (!raw) { decOutput.textContent = ""; b11Output.textContent = ""; return; }
    try {
      const value = source === "dec" ? core.parseDecimalString(raw) : core.parseBase11String(raw);
      const formatted = core.toBase11(value);
      decOutput.textContent = decimalText(value, core.decimalRepeats(value));
      b11Output.textContent = formatted.text;
    } catch (error) {
      decOutput.textContent = "";
      b11Output.textContent = "";
      convError.textContent = error.message;
    }
  }
  if (decInput) decInput.addEventListener("input", function () { updateConverter("dec"); });
  if (b11Input) b11Input.addEventListener("input", function () { updateConverter("b11"); });
  updateConverter("dec");

  const calcInput = document.getElementById("calc-expression");
  const calcError = document.getElementById("calc-error");
  const calcResult = document.getElementById("calc-result");
  const calcApprox = document.getElementById("calc-approx");
  const calcDec = document.getElementById("calc-result-dec");

  function calculateAndShow() {
    if (!calcInput || !calcResult) return;
    try {
      const value = core.calculate(calcInput.value);
      const formatted = core.formatBase11(value);
      const dec = decimalText(value, core.decimalRepeats(value));
      calcResult.dataset.dec = dec;
      calcResult.dataset.decDisplay = dec;
      calcResult.dataset.b11 = formatted.text;
      calcResult.dataset.approx = String(!!formatted.approx);
      calcResult.dataset.repeating = String(!!formatted.repeating);
      calcResult.dataset.note = formatted.repeating ? "These digits repeat forever." : (formatted.approx ? "Truncated, never rounded." : "");
      calcResult.querySelector(".value").textContent = formatted.text;
      if (calcApprox) calcApprox.textContent = formatted.approx ? "\u2248" : "";
      if (calcDec) calcDec.textContent = "(" + dec + " in decimal)";
      if (calcError) calcError.textContent = "";
      renderAll(false);
    } catch (error) {
      if (calcError) calcError.textContent = error.message;
    }
  }
  if (calcInput) {
    calcInput.addEventListener("keydown", function (event) { if (event.key === "Enter") calculateAndShow(); });
    calcInput.addEventListener("input", function () { if (calcError) calcError.textContent = ""; });
  }
  document.querySelectorAll(".keypad button").forEach(function (button) {
    button.addEventListener("click", function () {
      const key = button.dataset.key;
      if (key === "clear") { calcInput.value = ""; if (calcError) calcError.textContent = ""; calcInput.focus(); return; }
      if (key === "backspace") { calcInput.value = calcInput.value.slice(0, -1); calcInput.focus(); return; }
      if (key === "=") { calculateAndShow(); return; }
      calcInput.value += key;
      calcInput.focus();
    });
  });
  calculateAndShow();

  syncHash();
  window.Base11UI = { setMode: setMode, renderAll: renderAll, calculateAndShow: calculateAndShow, updateConverter: updateConverter };
})();
