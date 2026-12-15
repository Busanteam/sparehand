import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export const STUDIO_COOKIE = "sparehand_studio";
export const PORTAL_COOKIE = "sparehand_portal";

const STUDIO_MAX_AGE_SEC = 60 * 60 * 12;
export const PORTAL_MAX_AGE_SEC = 60 * 60 * 24 * 30;

export function studioSecret(): string | null {
  const value = process.env.SPAREHAND_STUDIO_SECRET?.trim();
  return value ? value : null;
}

export function databaseUrl(): string | null {
  const value = process.env.SPAREHAND_DATABASE_URL?.trim();
  return value ? value : null;
}

/** Compare digests so the check does not leak the secret length. */
export function passwordsMatch(input: string, secret: string): boolean {
  const left = createHash("sha256").update(input).digest();
  const right = createHash("sha256").update(secret).digest();
  return timingSafeEqual(left, right);
}

export function signStudioSession(secret: string, now = Date.now()): string {
  const exp = Math.floor(now / 1000) + STUDIO_MAX_AGE_SEC;
  const payload = `v1.${exp}`;
  const sig = createHmac("sha256", secret).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function verifyStudioSession(
  token: string,
  secret: string,
  now = Date.now(),
): boolean {
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [version, expRaw, sig] = parts;
  if (version !== "v1" || !expRaw || !sig) return false;
  if (!/^\d+$/.test(expRaw)) return false;
  const exp = Number(expRaw);
  if (!Number.isFinite(exp) || exp * 1000 <= now) return false;
  const expected = createHmac("sha256", secret)
    .update(`v1.${expRaw}`)
    .digest("base64url");
  const actualBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expected);
  if (actualBuf.length !== expectedBuf.length) return false;
  return timingSafeEqual(actualBuf, expectedBuf);
}
