import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { teamNotice } from "./notice";

test("team notice never includes the submitted idea", () => {
  const idea = "competitor-secret-route-planner";
  const notice = teamNotice("Harbor Co");
  const encoded = JSON.stringify(notice);
  assert.equal(encoded.includes(idea), false);
  assert.equal(encoded.includes("Harbor Co"), true);
  assert.equal(notice.message.includes("not included"), true);
});

test("portal schema forces row level security and does not grant anon", () => {
  const sql = readFileSync(new URL("../../../supabase/portal.sql", import.meta.url), "utf8");
  assert.match(sql, /force row level security/i);
  assert.doesNotMatch(sql, /grant\s+[\s\S]*\sto\s+anon/i);
  assert.doesNotMatch(sql, /grant\s+[\s\S]*\sto\s+authenticated/i);
  assert.match(sql, /sparehand_api/);
});
