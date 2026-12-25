import test from "node:test";
import assert from "node:assert/strict";
import {
  IC_CATALOG,
  PROCESS_NODES,
  decodeResistor4Band,
  decodeResistor5Band,
  computeRcFilter,
  sweepRcBode,
  computeVoltageDivider,
  computeLedResistor,
  floatToBits32,
  inspectFloat32Bits,
} from "../src/engine/calculators.ts";

test("IC catalog contains 6 DIP chips with matching pin counts and sequential numbering", () => {
  assert.equal(IC_CATALOG.length, 6);
  for (const chip of IC_CATALOG) {
    const expected = Number(chip.package.split("-")[1]);
    assert.equal(chip.pins.length, expected, `${chip.name} pin count mismatch`);
    chip.pins.forEach((p, idx) => assert.equal(p.pin, idx + 1));
  }
});

test("4-band resistor decoder matches standard values", () => {
  // Brown-Black-Red-Gold = 1 kΩ ±5%
  const r1 = decodeResistor4Band("brown", "black", "red", "gold");
  assert.equal(r1.ohms, 1000);
  assert.equal(r1.formatted, "1 kΩ");
  assert.equal(r1.tolerancePct, 5);

  // Yellow-Violet-Orange-Gold = 47 kΩ ±5%
  const r2 = decodeResistor4Band("yellow", "violet", "orange", "gold");
  assert.equal(r2.ohms, 47000);
  assert.equal(r2.formatted, "47 kΩ");
});

test("5-band resistor decoder matches precision values", () => {
  // Brown-Black-Black-Brown-Brown = 1 kΩ ±1%
  const r = decodeResistor5Band("brown", "black", "black", "brown", "brown");
  assert.equal(r.ohms, 1000);
  assert.equal(r.tolerancePct, 1);

  // Red-Red-Black-Red-Brown = 22 kΩ ±1%
  const r2 = decodeResistor5Band("red", "red", "black", "red", "brown");
  assert.equal(r2.ohms, 22000);
});

test("RC low-pass filter cutoff frequency and -3 dB Bode response", () => {
  const { fcHz, tauSec } = computeRcFilter({ rOhm: 1000, cFarad: 1e-6 });
  assert.ok(Math.abs(tauSec - 0.001) < 1e-9);
  assert.ok(Math.abs(fcHz - 159.155) < 0.05);

  const bode = sweepRcBode({ rOhm: 1000, cFarad: 1e-6, kind: "lowpass", points: 49 });
  assert.equal(bode.length, 49);
  // Midpoint is exact cutoff frequency fc -> -3.01 dB, -45°
  const mid = bode[24];
  assert.ok(Math.abs(mid.magDb - -3.0103) < 0.1, `Expected -3dB at fc, got ${mid.magDb}`);
  assert.ok(Math.abs(mid.phaseDeg - -45) < 0.5, `Expected -45° at fc, got ${mid.phaseDeg}`);
});

test("Voltage divider and LED resistor calculators", () => {
  const div = computeVoltageDivider({ vinV: 5, r1Ohm: 1000, r2Ohm: 1000 });
  assert.ok(Math.abs(div.voutV - 2.5) < 1e-6);
  assert.ok(Math.abs(div.currentMa - 2.5) < 1e-6);

  const led = computeLedResistor({ vsV: 5, vfV: 2, ifMa: 10 });
  assert.equal(led.valid, true);
  assert.ok(Math.abs(led.ohms - 300) < 1e-6);
  assert.ok(Math.abs(led.powerMw - 30) < 1e-6);

  const badLed = computeLedResistor({ vsV: 1.8, vfV: 2.2, ifMa: 10 });
  assert.equal(badLed.valid, false);
});

test("IEEE-754 float32 inspector decodes normal, zero, inf, and NaN accurately", () => {
  const one = inspectFloat32Bits(floatToBits32(1.0));
  assert.equal(one.kind, "normal");
  assert.equal(one.hex, "0x3F800000");
  assert.equal(one.exponentUnbiased, 0);
  assert.equal(one.mantissaRaw, 0);

  const neg = inspectFloat32Bits(floatToBits32(-3.5));
  assert.equal(neg.signBit, 1);
  assert.equal(neg.value, -3.5);

  const zero = inspectFloat32Bits(0);
  assert.equal(zero.kind, "zero");

  const inf = inspectFloat32Bits(0x7f800000);
  assert.equal(inf.kind, "infinity");

  const nan = inspectFloat32Bits(0x7fc00001);
  assert.equal(nan.kind, "nan");
});

test("Process node timeline spans 10 µm (1971) to 2 nm (2025)", () => {
  assert.equal(PROCESS_NODES.length, 8);
  assert.equal(PROCESS_NODES[0].node, "10 µm");
  assert.equal(PROCESS_NODES[PROCESS_NODES.length - 1].node, "2 nm");
});
