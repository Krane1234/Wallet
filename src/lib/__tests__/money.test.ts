import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  MAX_USD_CENTS,
  addCents,
  assertSafeCents,
  formatApyFromBps,
  formatUsd,
  parseUsdInputToCents,
  subtractCents,
} from "../money.ts";

describe("assertSafeCents", () => {
  it("accepts valid safe integers including zero and negatives", () => {
    assert.equal(assertSafeCents(0), 0);
    assert.equal(assertSafeCents(1250), 1250);
    assert.equal(assertSafeCents(-500), -500);
  });

  it("rejects non-integers, NaN, Infinity, and unsafe integers", () => {
    assert.throws(() => assertSafeCents(12.5), RangeError);
    assert.throws(() => assertSafeCents(Number.NaN), RangeError);
    assert.throws(() => assertSafeCents(Number.POSITIVE_INFINITY), RangeError);
    assert.throws(() => assertSafeCents(Number.MAX_SAFE_INTEGER + 1), RangeError);
  });
});

describe("parseUsdInputToCents", () => {
  it("parses whole numbers, decimals, commas, whitespace, and leading $", () => {
    assert.deepEqual(parseUsdInputToCents("100"), { ok: true, cents: 10000 });
    assert.deepEqual(parseUsdInputToCents("12.5"), { ok: true, cents: 1250 });
    assert.deepEqual(parseUsdInputToCents("12.05"), { ok: true, cents: 1205 });
    assert.deepEqual(parseUsdInputToCents("  $1,234.56  "), {
      ok: true,
      cents: 123456,
    });
    assert.deepEqual(parseUsdInputToCents("0.00"), { ok: true, cents: 0 });
    assert.deepEqual(parseUsdInputToCents("99,999,999.99"), {
      ok: true,
      cents: MAX_USD_CENTS,
    });
  });

  it("rejects empty, negative, malformed, >2 decimals, and out-of-range inputs", () => {
    assert.equal(parseUsdInputToCents("").ok, false);
    assert.equal(parseUsdInputToCents("   ").ok, false);
    assert.equal(parseUsdInputToCents("-10.00").ok, false);
    assert.equal(parseUsdInputToCents("abc").ok, false);
    assert.equal(parseUsdInputToCents("12.345").ok, false);
    assert.equal(parseUsdInputToCents("12,34.56").ok, false);
    assert.equal(parseUsdInputToCents("100000000.00").ok, false);
    assert.equal(parseUsdInputToCents("999999999999999999999").ok, false);
    assert.equal(parseUsdInputToCents(".50").ok, false);
  });
});

describe("formatUsd", () => {
  it("formats zero, positive, and negative cents accurately", () => {
    assert.equal(formatUsd(0), "$0.00");
    assert.equal(formatUsd(5), "$0.05");
    assert.equal(formatUsd(123456), "$1,234.56");
    assert.equal(formatUsd(-5000), "-$50.00");
    assert.equal(formatUsd(MAX_USD_CENTS), "$99,999,999.99");
  });

  it("supports showSign option without prefixing zero", () => {
    assert.equal(formatUsd(0, { showSign: true }), "$0.00");
    assert.equal(formatUsd(2500, { showSign: true }), "+$25.00");
    assert.equal(formatUsd(-2500, { showSign: true }), "-$25.00");
  });

  it("rejects non-integer inputs", () => {
    assert.throws(() => formatUsd(10.25), RangeError);
  });
});

describe("addCents and subtractCents", () => {
  it("performs exact integer arithmetic", () => {
    assert.equal(addCents(10, 20), 30);
    assert.equal(addCents(1999, 1), 2000);
    assert.equal(subtractCents(2000, 1), 1999);
    assert.equal(subtractCents(500, 1200), -700);
  });

  it("rejects non-integer operands and unsafe results", () => {
    assert.throws(() => addCents(0.1, 0.2), RangeError);
    assert.throws(() => subtractCents(10, 0.5), RangeError);
    assert.throws(() => addCents(Number.MAX_SAFE_INTEGER, 1), RangeError);
  });
});

describe("formatApyFromBps", () => {
  it("formats basis points accurately to percentage strings", () => {
    assert.equal(formatApyFromBps(0), "0.00%");
    assert.equal(formatApyFromBps(50), "0.50%");
    assert.equal(formatApyFromBps(425), "4.25%");
    assert.equal(formatApyFromBps(1005), "10.05%");
    assert.equal(formatApyFromBps(-25), "-0.25%");
  });

  it("rejects non-integer basis points", () => {
    assert.throws(() => formatApyFromBps(4.25), RangeError);
    assert.throws(() => formatApyFromBps(Number.NaN), RangeError);
  });
});
