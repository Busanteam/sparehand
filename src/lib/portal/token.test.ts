import assert from "node:assert/strict";
import test from "node:test";
import { generateAccessCode, hashAccessCode, isAccessCode } from "./token";

test("access code is not stored as its hash", () => {
  const code = generateAccessCode();
  const hash = hashAccessCode(code);
  assert.equal(isAccessCode(code), true);
  assert.notEqual(code, hash);
  assert.equal(hash, hashAccessCode(code));
  assert.equal(/^[a-f0-9]{64}$/.test(hash), true);
  assert.equal(code.includes(hash), false);
});
