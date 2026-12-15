import assert from "node:assert/strict";
import test from "node:test";
import { GET } from "@/app/api/studio/engagements/route";
import {
  databaseUrl,
  passwordsMatch,
  signStudioSession,
  studioSecret,
  verifyStudioSession,
} from "./studio-session";

test("studio session rejects a missing or forged cookie", () => {
  const secret = "studio-test-secret";
  const token = signStudioSession(secret, 1_700_000_000_000);
  assert.equal(verifyStudioSession(token, secret, 1_700_000_000_000), true);
  assert.equal(verifyStudioSession("", secret, 1_700_000_000_000), false);
  assert.equal(verifyStudioSession(token, "other-secret", 1_700_000_000_000), false);
  assert.equal(
    verifyStudioSession(token, secret, 1_700_000_000_000 + 13 * 60 * 60 * 1000),
    false,
  );
  assert.equal(passwordsMatch("correct", "correct"), true);
  assert.equal(passwordsMatch("nope", "correct"), false);
});

test("studio and database stay closed without secrets", () => {
  const previousStudio = process.env.SPAREHAND_STUDIO_SECRET;
  const previousDb = process.env.SPAREHAND_DATABASE_URL;
  delete process.env.SPAREHAND_STUDIO_SECRET;
  delete process.env.SPAREHAND_DATABASE_URL;
  assert.equal(studioSecret(), null);
  assert.equal(databaseUrl(), null);
  if (previousStudio === undefined) delete process.env.SPAREHAND_STUDIO_SECRET;
  else process.env.SPAREHAND_STUDIO_SECRET = previousStudio;
  if (previousDb === undefined) delete process.env.SPAREHAND_DATABASE_URL;
  else process.env.SPAREHAND_DATABASE_URL = previousDb;
});

test("studio route stays closed without a cookie or secret", async () => {
  const previous = process.env.SPAREHAND_STUDIO_SECRET;
  process.env.SPAREHAND_STUDIO_SECRET = "route-secret";
  const open = await GET(
    new Request("https://sparehand.vercel.app/api/studio/engagements"),
  );
  assert.equal(open.status, 401);
  delete process.env.SPAREHAND_STUDIO_SECRET;
  const closed = await GET(
    new Request("https://sparehand.vercel.app/api/studio/engagements"),
  );
  assert.equal(closed.status, 503);
  if (previous === undefined) delete process.env.SPAREHAND_STUDIO_SECRET;
  else process.env.SPAREHAND_STUDIO_SECRET = previous;
});
