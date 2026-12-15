import assert from "node:assert/strict";
import test from "node:test";
import { shapeCustomerPayload, toStudioListItem } from "./customer-view";

test("customer payload hides drafts and internal notes", () => {
  const payload = shapeCustomerPayload({
    id: 7,
    companyName: "Northwind",
    contactName: "Ada",
    email: "ada@northwind.test",
    featureDetail: "Private scheduling idea",
    usersDescription: "Dispatchers",
    currentApproach: "Spreadsheets",
    constraints: "No public signup",
    status: "in_review",
    createdAt: "2026-12-16T00:00:00.000Z",
    verdictDraft: {
      verdict: "feasible",
      summary: "SECRET DRAFT VERDICT",
      reasons: "not ready",
    },
    verdictPublished: null,
    designDraft: {
      problem: "SECRET DRAFT DESIGN",
      users: "",
      modules: "",
      screens: "",
      data: "",
      outOfScope: "",
      phases: "",
      assumptions: "",
    },
    designPublished: null,
    notes: "INTERNAL NOTE",
    messages: [
      {
        id: 1,
        author: "studio",
        body: "Can you share the current roster?",
        createdAt: "2026-12-16T01:00:00.000Z",
      },
    ],
  });
  const encoded = JSON.stringify(payload);
  assert.equal(payload.verdict, null);
  assert.equal(payload.design, null);
  assert.equal(encoded.includes("SECRET DRAFT"), false);
  assert.equal(encoded.includes("INTERNAL NOTE"), false);
  assert.equal(payload.messages[0]?.body, "Can you share the current roster?");
});

test("studio queue omits the idea text", () => {
  const item = toStudioListItem({
    id: 3,
    companyName: "Acme",
    status: "submitted",
    createdAt: "2026-12-16T00:00:00.000Z",
    featureDetail: "Do not show this idea in the queue",
  });
  assert.deepEqual(Object.keys(item).sort(), [
    "companyName",
    "createdAt",
    "id",
    "status",
  ]);
  assert.equal(JSON.stringify(item).includes("Do not show"), false);
});
