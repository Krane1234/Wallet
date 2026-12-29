import crypto from "node:crypto";

export const SESSION_COOKIE_NAME = "solarity_session";
export const SESSION_MAX_AGE_SECONDS = 8 * 60 * 60; // 8 hours

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_ATTEMPTS = 5;
const RATE_LIMIT_MAX_KEYS = 5000;

interface RateLimitEntry {
  attempts: number;
  resetAt: number;
}

const failedAttempts = new Map<string, RateLimitEntry>();

/**
 * Computes a salted one-way scrypt hash formatted as `<saltHex>:<keyHex>`.
 */
export function hashPassword(password: string, saltHex?: string): string {
  const salt = saltHex ?? crypto.randomBytes(16).toString("hex");
  const key = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${key}`;
}

function safeEqualStrings(a: string, b: string): boolean {
  const hashA = crypto.createHash("sha256").update(a, "utf8").digest();
  const hashB = crypto.createHash("sha256").update(b, "utf8").digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

/**
 * Verifies a password against a stored `<saltHex>:<keyHex>` scrypt hash in constant time.
 */
export function verifyPasswordHash(
  password: string,
  storedHash: string
): boolean {
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const saltHex = parts[0];
  const expectedKeyHex = parts[1];
  if (!saltHex || !expectedKeyHex) return false;
  if (!/^[0-9a-f]+$/i.test(saltHex) || !/^[0-9a-f]+$/i.test(expectedKeyHex)) {
    return false;
  }

  const expectedKey = Buffer.from(expectedKeyHex, "hex");
  if (expectedKey.length === 0) return false;

  const actualKey = crypto.scryptSync(password, saltHex, expectedKey.length);
  if (actualKey.length !== expectedKey.length) return false;
  return crypto.timingSafeEqual(actualKey, expectedKey);
}

/**
 * Verifies login credentials against server environment secrets using constant-time checks.
 * Fails closed whenever required environment variables are missing or malformed.
 */
export function verifyCredentials(username: string, password: string): boolean {
  const expectedUsername = process.env.AUTH_USERNAME;
  const storedPasswordHash = process.env.AUTH_PASSWORD_HASH;
  if (!expectedUsername || !storedPasswordHash) {
    return false;
  }

  const usernameMatches = safeEqualStrings(username.trim(), expectedUsername);
  const passwordMatches = verifyPasswordHash(password, storedPasswordHash);
  return usernameMatches && passwordMatches;
}

function getSessionSecret(): string | null {
  const secret = process.env.AUTH_SESSION_SECRET;
  if (!secret || secret.length < 32) {
    return null;
  }
  return secret;
}

interface SessionPayload {
  sub: string;
  exp: number;
}

function signPayload(encodedPayload: string, secret: string): string {
  return crypto
    .createHmac("sha256", secret)
    .update(encodedPayload, "utf8")
    .digest("base64url");
}

/**
 * Creates an HMAC-SHA256 signed session token containing username and expiry.
 */
export function createSessionToken(
  username: string,
  nowMs: number = Date.now()
): string {
  const secret = getSessionSecret();
  if (!secret) {
    throw new Error("AUTH_SESSION_SECRET is missing or too short.");
  }

  const payload: SessionPayload = {
    sub: username,
    exp: Math.floor(nowMs / 1000) + SESSION_MAX_AGE_SECONDS,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const signature = signPayload(encodedPayload, secret);
  return `${encodedPayload}.${signature}`;
}

/**
 * Validates signature and expiry of a session token in constant time.
 * Returns the authenticated payload or null if invalid/expired.
 */
export function verifySessionToken(
  token: string | undefined,
  nowMs: number = Date.now()
): SessionPayload | null {
  if (!token) return null;
  const secret = getSessionSecret();
  if (!secret) return null;

  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const encodedPayload = parts[0];
  const providedSig = parts[1];
  if (!encodedPayload || !providedSig) return null;

  const expectedSig = signPayload(encodedPayload, secret);
  const providedBuf = Buffer.from(providedSig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (providedBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(providedBuf, expectedBuf)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8")
    ) as Partial<SessionPayload>;
    if (
      typeof parsed.sub !== "string" ||
      parsed.sub.length === 0 ||
      typeof parsed.exp !== "number"
    ) {
      return null;
    }
    if (parsed.exp <= Math.floor(nowMs / 1000)) {
      return null;
    }
    return { sub: parsed.sub, exp: parsed.exp };
  } catch {
    return null;
  }
}

function pruneExpiredEntries(nowMs: number): void {
  if (failedAttempts.size < RATE_LIMIT_MAX_KEYS) return;
  for (const [key, entry] of failedAttempts.entries()) {
    if (entry.resetAt <= nowMs) {
      failedAttempts.delete(key);
    }
  }
}

/**
 * Checks whether an IP/client key is currently rate-limited after repeated failed logins.
 */
export function checkLoginRateLimit(
  clientKey: string,
  nowMs: number = Date.now()
): { allowed: boolean; retryAfterSeconds: number } {
  const entry = failedAttempts.get(clientKey);
  if (!entry) {
    return { allowed: true, retryAfterSeconds: 0 };
  }
  if (entry.resetAt <= nowMs) {
    failedAttempts.delete(clientKey);
    return { allowed: true, retryAfterSeconds: 0 };
  }
  if (entry.attempts >= RATE_LIMIT_MAX_ATTEMPTS) {
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((entry.resetAt - nowMs) / 1000)
    );
    return { allowed: false, retryAfterSeconds };
  }
  return { allowed: true, retryAfterSeconds: 0 };
}

/**
 * Records a failed login attempt for the specified client key.
 */
export function recordFailedLogin(
  clientKey: string,
  nowMs: number = Date.now()
): void {
  pruneExpiredEntries(nowMs);
  const existing = failedAttempts.get(clientKey);
  if (!existing || existing.resetAt <= nowMs) {
    failedAttempts.set(clientKey, {
      attempts: 1,
      resetAt: nowMs + RATE_LIMIT_WINDOW_MS,
    });
    return;
  }
  existing.attempts += 1;
}

/**
 * Clears recorded failed login attempts after a successful sign-in.
 */
export function clearLoginAttempts(clientKey: string): void {
  failedAttempts.delete(clientKey);
}
