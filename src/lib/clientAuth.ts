const SESSION_STORAGE_KEY = "crestline-demo-session-v1";
const SESSION_MAX_AGE_MS = 8 * 60 * 60 * 1000; // 8 hours
const HASH_PREFIX = "crestline-cu-v1:";
const EXPECTED_USERNAME = "love3apparel";
const EXPECTED_PASSWORD_SHA256 =
  "33bc22cc0ffeb53cc549a0a96bbde6ca0b1f382a4e47fe9b18c6f94105121ca1";

interface ClientSession {
  username: string;
  exp: number;
}

function bufferToHex(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let hex = "";
  for (let i = 0; i < bytes.length; i += 1) {
    hex += bytes[i]!.toString(16).padStart(2, "0");
  }
  return hex;
}

function constantTimeEqualHex(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

/**
 * Verifies demo credentials in the browser using Web Crypto SHA-256 and stores
 * an expiring client-side session flag in sessionStorage/localStorage.
 * Note: Intended solely for static GitHub Pages demo hosting (not server-grade security).
 */
export async function signInClient(
  username: string,
  password: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  const trimmedUser = username.trim();
  if (!trimmedUser || !password) {
    return { ok: false, error: "Please enter a valid username and password." };
  }

  if (
    typeof window === "undefined" ||
    !window.crypto ||
    !window.crypto.subtle
  ) {
    return {
      ok: false,
      error: "Secure sign-in requires a modern browser over HTTPS or localhost.",
    };
  }

  const encoder = new TextEncoder();
  const digestBuffer = await window.crypto.subtle.digest(
    "SHA-256",
    encoder.encode(`${HASH_PREFIX}${password}`)
  );
  const passwordHash = bufferToHex(digestBuffer);

  const userMatch = constantTimeEqualHex(trimmedUser, EXPECTED_USERNAME);
  const passMatch = constantTimeEqualHex(passwordHash, EXPECTED_PASSWORD_SHA256);

  if (!userMatch || !passMatch) {
    return { ok: false, error: "Invalid username or password." };
  }

  const session: ClientSession = {
    username: EXPECTED_USERNAME,
    exp: Date.now() + SESSION_MAX_AGE_MS,
  };

  try {
    window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
  } catch {
    return {
      ok: false,
      error: "Browser storage is unavailable. Please allow storage to sign in.",
    };
  }

  return { ok: true };
}

/**
 * Checks whether a non-expired client demo session exists in browser storage.
 */
export function isClientAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as Partial<ClientSession>;
    if (
      typeof parsed.username !== "string" ||
      parsed.username !== EXPECTED_USERNAME ||
      typeof parsed.exp !== "number"
    ) {
      return false;
    }
    if (parsed.exp <= Date.now()) {
      window.localStorage.removeItem(SESSION_STORAGE_KEY);
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * Clears the client demo session from browser storage.
 */
export function signOutClient(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(SESSION_STORAGE_KEY);
  } catch {
    // Ignore storage access errors during sign-out.
  }
}
