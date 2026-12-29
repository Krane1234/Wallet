import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import {
  checkLoginRateLimit,
  clearLoginAttempts,
  createSessionToken,
  hashPassword,
  recordFailedLogin,
  verifyCredentials,
  verifyPasswordHash,
  verifySessionToken,
} from "../auth.ts";

const TEST_USER = "testmember";
const TEST_PASS = "StrongPass!99";
const TEST_SECRET = "a".repeat(64);

describe("auth utilities", () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    process.env.AUTH_USERNAME = TEST_USER;
    process.env.AUTH_PASSWORD_HASH = hashPassword(TEST_PASS);
    process.env.AUTH_SESSION_SECRET = TEST_SECRET;
  });

  afterEach(() => {
    process.env = { ...originalEnv };
    clearLoginAttempts("ip-1");
  });

  it("hashes and verifies matching passwords", () => {
    const hash = hashPassword(TEST_PASS);
    assert.ok(hash.includes(":"));
    assert.equal(verifyPasswordHash(TEST_PASS, hash), true);
    assert.equal(verifyPasswordHash("wrong", hash), false);
    assert.equal(verifyPasswordHash(TEST_PASS, "malformed"), false);
  });

  it("accepts only exact username and password credentials", () => {
    assert.equal(verifyCredentials(TEST_USER, TEST_PASS), true);
    assert.equal(verifyCredentials(` ${TEST_USER} `, TEST_PASS), true);
    assert.equal(verifyCredentials(TEST_USER, "WrongPass!1"), false);
    assert.equal(verifyCredentials("otheruser", TEST_PASS), false);
  });

  it("fails closed when auth environment variables are missing", () => {
    delete process.env.AUTH_PASSWORD_HASH;
    assert.equal(verifyCredentials(TEST_USER, TEST_PASS), false);
    delete process.env.AUTH_SESSION_SECRET;
    assert.equal(verifySessionToken("a.b"), null);
  });

  it("creates, verifies, and rejects tampered or expired session tokens", () => {
    const nowMs = Date.now();
    const token = createSessionToken(TEST_USER, nowMs);
    const verified = verifySessionToken(token, nowMs);
    assert.equal(verified?.sub, TEST_USER);

    const [payloadPart] = token.split(".");
    assert.equal(verifySessionToken(`${payloadPart}.tampered`, nowMs), null);
    assert.equal(
      verifySessionToken(token, nowMs + 9 * 60 * 60 * 1000),
      null
    );
  });

  it("rate-limits repeated failed attempts per client key", () => {
    const nowMs = Date.now();
    for (let i = 0; i < 4; i += 1) {
      recordFailedLogin("ip-1", nowMs);
      assert.equal(checkLoginRateLimit("ip-1", nowMs).allowed, true);
    }
    recordFailedLogin("ip-1", nowMs);
    const blocked = checkLoginRateLimit("ip-1", nowMs);
    assert.equal(blocked.allowed, false);
    assert.ok(blocked.retryAfterSeconds > 0);

    // After 15 minutes window resets
    assert.equal(
      checkLoginRateLimit("ip-1", nowMs + 16 * 60 * 1000).allowed,
      true
    );
  });
});
