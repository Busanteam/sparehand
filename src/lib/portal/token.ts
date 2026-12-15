import { createHash, randomBytes } from "node:crypto";

/** Unguessable recovery code. Shown once. Only its SHA-256 is stored. */
export function generateAccessCode(): string {
  return randomBytes(32).toString("base64url");
}

export function hashAccessCode(code: string): string {
  return createHash("sha256").update(code).digest("hex");
}

export function isAccessCode(code: string): boolean {
  return /^[A-Za-z0-9_-]{43}$/.test(code);
}
