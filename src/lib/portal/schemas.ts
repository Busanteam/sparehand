import { z } from "zod";

export const verdictValueSchema = z.enum([
  "feasible",
  "feasible_with_limits",
  "not_feasible",
  "needs_info",
]);

export const designSchema = z.object({
  problem: z.string().trim().max(4000),
  users: z.string().trim().max(4000),
  modules: z.string().trim().max(4000),
  screens: z.string().trim().max(4000),
  data: z.string().trim().max(4000),
  outOfScope: z.string().trim().max(4000),
  phases: z.string().trim().max(4000),
  assumptions: z.string().trim().max(4000),
});

export const requestBodySchema = z.object({
  companyName: z.string().trim().min(1).max(200),
  contactName: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(320),
  featureDetail: z.string().trim().min(1).max(8000),
  usersDescription: z.string().trim().min(1).max(4000),
  currentApproach: z.string().trim().max(4000),
  constraints: z.string().trim().max(4000),
  confidentialityAccepted: z.literal(true),
});

export const sessionBodySchema = z.object({
  email: z.string().trim().email().max(320),
  code: z.string().trim().min(20).max(80),
});

export const messageBodySchema = z.object({
  body: z.string().trim().min(1).max(4000),
});

export const studioLoginSchema = z.object({
  password: z.string().min(1).max(200),
});

export const studioPatchSchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("start_review") }),
  z.object({
    action: z.literal("save_verdict"),
    verdict: verdictValueSchema,
    summary: z.string().trim().max(4000),
    reasons: z.string().trim().max(4000),
  }),
  z.object({
    action: z.literal("save_design"),
    design: designSchema,
  }),
  z.object({
    action: z.literal("save_notes"),
    notes: z.string().trim().max(8000),
  }),
  z.object({
    action: z.literal("publish_verdict"),
    verdict: verdictValueSchema,
    summary: z.string().trim().min(1).max(4000),
    reasons: z.string().trim().max(4000),
  }),
  z.object({
    action: z.literal("publish_design"),
    design: designSchema,
  }),
  z.object({
    action: z.literal("set_status"),
    status: z.enum(["building", "declined", "closed"]),
  }),
]);

export type RequestBody = z.infer<typeof requestBodySchema>;
export type ServiceDesignInput = z.infer<typeof designSchema>;
