import { rateLimit } from "@/lib/api/rate-limit";
import { zodErrorMessage } from "@/lib/api/schemas";
import { portalError, privateJson, withPortalCookie } from "@/lib/portal/http";
import { notifyTeamOfRequest } from "@/lib/portal/notify";
import { createEngagement } from "@/lib/portal/repository";
import { requestBodySchema } from "@/lib/portal/schemas";
import { generateAccessCode, hashAccessCode } from "@/lib/portal/token";

export async function POST(request: Request) {
  const limited = rateLimit(request, {
    prefix: "portal-create",
    limit: 5,
    windowMs: 60 * 60 * 1000,
  });
  if (limited) return limited;

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return privateJson({ error: "invalid_json" }, 400);
  }
  const parsed = requestBodySchema.safeParse(json);
  if (!parsed.success) {
    return privateJson({ error: zodErrorMessage(parsed.error) }, 400);
  }

  const accessCode = generateAccessCode();
  try {
    const id = await createEngagement(
      {
        companyName: parsed.data.companyName,
        contactName: parsed.data.contactName,
        email: parsed.data.email,
        featureDetail: parsed.data.featureDetail,
        usersDescription: parsed.data.usersDescription,
        currentApproach: parsed.data.currentApproach,
        constraints: parsed.data.constraints,
      },
      hashAccessCode(accessCode),
    );
    if (!id) return privateJson({ error: "portal_failed" }, 500);
    await notifyTeamOfRequest(parsed.data.companyName);
    return withPortalCookie(
      privateJson({ ok: true, accessCode }),
      accessCode,
    );
  } catch (err) {
    return portalError(err);
  }
}
