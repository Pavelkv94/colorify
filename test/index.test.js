const { test } = require("node:test");
const assert = require("node:assert/strict");
const { applyColor, colors } = require("..");

const ESC = "\x1b[";

// the suite asserts coloured output; NO_COLOR is exercised explicitly below
delete process.env.NO_COLOR;

test("wraps text in the colour code and a reset", () => {
  assert.equal(applyColor("hi", colors.textColor.red), `${ESC}31mhi${ESC}0m`);
});

test("supports combined codes", () => {
  const code = colors.bgColor.bgYellow + colors.textColor.black;
  assert.equal(applyColor("hi", code), `${ESC}43m${ESC}30mhi${ESC}0m`);
});

test("stringifies non-string input", () => {
  assert.equal(applyColor(42, colors.textColor.green), `${ESC}32m42${ESC}0m`);
});

test("exposes the standard SGR codes", () => {
  const expected = {
    bgColor: [40, 41, 42, 43, 44, 45, 46, 47],
    textColor: [30, 31, 32, 33, 34, 35, 36, 37],
    decoration: [0, 1, 2, 3, 4, 7, 8, 9],
  };
  for (const [group, codes] of Object.entries(expected)) {
    assert.deepEqual(Object.values(colors[group]), codes.map((n) => `${ESC}${n}m`), group);
  }
});

test("keeps the outer style after a nested applyColor call", () => {
  const inner = applyColor("disk full", colors.textColor.red);
  const outer = applyColor(`warn: ${inner} retry`, colors.bgColor.bgYellow);

  assert.equal(outer, `${ESC}43mwarn: ${ESC}31mdisk full${ESC}0m${ESC}43m retry${ESC}0m`);
});

test("re-applies the outer style after every nested reset", () => {
  const word = (w) => applyColor(w, colors.decoration.bright);
  const line = applyColor(`${word("a")} ${word("b")}`, colors.textColor.blue);

  assert.equal(line.split(`${ESC}0m${ESC}34m`).length - 1, 2);
  assert.ok(line.endsWith(`b${ESC}0m${ESC}34m${ESC}0m`));
});

test("accepts several codes as separate arguments", () => {
  assert.equal(
    applyColor("hi", colors.bgColor.bgYellow, colors.textColor.black),
    applyColor("hi", colors.bgColor.bgYellow + colors.textColor.black),
  );
});

test("returns plain text when no code is given", () => {
  assert.equal(applyColor("hi"), "hi");
  assert.equal(applyColor(7), "7");
});

test("respects NO_COLOR", (t) => {
  const previous = process.env.NO_COLOR;
  t.after(() => {
    if (previous === undefined) delete process.env.NO_COLOR;
    else process.env.NO_COLOR = previous;
  });

  process.env.NO_COLOR = "1";
  assert.equal(applyColor("hi", colors.textColor.red), "hi");

  // an empty value does not disable colours (per no-color.org)
  process.env.NO_COLOR = "";
  assert.equal(applyColor("hi", colors.textColor.red), `${ESC}31mhi${ESC}0m`);
});
