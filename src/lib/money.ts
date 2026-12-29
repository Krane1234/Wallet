import type { Cents } from "../types/banking.ts";

/**
 * Maximum single USD amount accepted by input parsing: $99,999,999.99 (in cents).
 */
export const MAX_USD_CENTS: Cents = 9_999_999_999;

const USD_INPUT_PATTERN = /^\$?(\d{1,3}(?:,\d{3})*|\d+)(?:\.(\d{1,2}))?$/;

/**
 * Verifies that a monetary value is a finite safe integer count of cents.
 *
 * @param cents Value to validate.
 * @returns The validated integer cents value.
 * @throws {RangeError} When the value is not a finite safe integer.
 */
export function assertSafeCents(cents: number): Cents {
  if (!Number.isFinite(cents) || !Number.isInteger(cents)) {
    throw new RangeError(
      `Expected an integer number of cents, received ${String(cents)}.`
    );
  }
  if (!Number.isSafeInteger(cents)) {
    throw new RangeError(
      `Cents value ${String(cents)} exceeds JavaScript safe integer range.`
    );
  }
  return cents;
}

/**
 * Parses a user-entered USD string into integer cents without floating-point math.
 * Accepts optional leading `$`, valid thousands commas, and up to 2 decimal places.
 * Rejects empty strings, negatives, non-numeric input, more than 2 decimals, and values above
 * $99,999,999.99. Callers enforcing transfer minimums should also verify `cents > 0`.
 *
 * @param raw Raw text entered by the user.
 * @returns Parsed integer cents on success, or a user-friendly validation error.
 */
export function parseUsdInputToCents(
  raw: string
): { ok: true; cents: Cents } | { ok: false; error: string } {
  const trimmed = raw.trim();

  if (trimmed.length === 0) {
    return { ok: false, error: "Enter an amount in USD." };
  }

  if (trimmed.startsWith("-")) {
    return { ok: false, error: "Amount cannot be negative." };
  }

  const match = USD_INPUT_PATTERN.exec(trimmed);
  if (!match) {
    return {
      ok: false,
      error: "Enter a valid USD amount (up to 2 decimal places).",
    };
  }

  const wholePartRaw = match[1];
  const fractionPartRaw = match[2] ?? "";

  if (wholePartRaw === undefined) {
    return {
      ok: false,
      error: "Enter a valid USD amount (up to 2 decimal places).",
    };
  }

  const wholeDigits = wholePartRaw.replaceAll(",", "");
  const paddedFraction = fractionPartRaw.padEnd(2, "0");

  // Use BigInt for intermediate arithmetic so very large digit strings never overflow before checking MAX_USD_CENTS.
  const totalCentsBigInt = BigInt(wholeDigits) * 100n + BigInt(paddedFraction);

  if (totalCentsBigInt > BigInt(MAX_USD_CENTS)) {
    return {
      ok: false,
      error: "Amount exceeds the maximum allowed value of $99,999,999.99.",
    };
  }

  return { ok: true, cents: Number(totalCentsBigInt) };
}

function addThousandsSeparators(digits: string): string {
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

/**
 * Formats integer cents as a USD currency string using pure integer math.
 *
 * @param cents Safe integer cents value.
 * @param options Optional formatting flags.
 * @param options.showSign When true, prefixes positive non-zero values with "+".
 * @returns Formatted USD string such as "$1,234.56", "-$50.00", or "+$50.00".
 */
export function formatUsd(
  cents: Cents,
  options?: { showSign?: boolean }
): string {
  const safeCents = assertSafeCents(cents);
  const isNegative = safeCents < 0;
  const absCents = BigInt(safeCents < 0 ? -safeCents : safeCents);

  const dollars = absCents / 100n;
  const remainder = absCents % 100n;

  const formattedDollars = addThousandsSeparators(dollars.toString());
  const formattedRemainder = remainder.toString().padStart(2, "0");

  let sign = "";
  if (isNegative) {
    sign = "-";
  } else if (options?.showSign && safeCents > 0) {
    sign = "+";
  }

  return `${sign}$${formattedDollars}.${formattedRemainder}`;
}

/**
 * Safely adds two integer cent values and verifies the result remains a safe integer.
 */
export function addCents(a: Cents, b: Cents): Cents {
  return assertSafeCents(assertSafeCents(a) + assertSafeCents(b));
}

/**
 * Safely subtracts `b` from `a` in integer cents and verifies the result remains a safe integer.
 */
export function subtractCents(a: Cents, b: Cents): Cents {
  return assertSafeCents(assertSafeCents(a) - assertSafeCents(b));
}

/**
 * Formats an annual percentage yield (APY) stored in basis points (1% = 100 bps).
 * Example: 425 bps -> "4.25%".
 *
 * @param bps Integer basis points value.
 * @returns Formatted percentage string with 2 decimal places.
 */
export function formatApyFromBps(bps: number): string {
  if (!Number.isFinite(bps) || !Number.isInteger(bps) || !Number.isSafeInteger(bps)) {
    throw new RangeError(
      `Expected an integer number of basis points, received ${String(bps)}.`
    );
  }

  const isNegative = bps < 0;
  const absBps = BigInt(isNegative ? -bps : bps);
  const wholePercent = absBps / 100n;
  const fractionalPercent = (absBps % 100n).toString().padStart(2, "0");

  return `${isNegative ? "-" : ""}${wholePercent.toString()}.${fractionalPercent}%`;
}
