import { rateLimit } from "@/lib/api/rate-limit";
import { zodErrorMessage } from "@/lib/api/schemas";
import {
  clearCookie,
  portalCodeFromRequest,
  portalError,
  privateJson,
  withPortalCookie,
} from "@/lib/portal/http";
import { getCustomerEngagement } from "@/lib/portal/repository";
import { sessionBodySchema } from "@/lib/portal/schemas";
import { PORTAL_COOKIE } from "@/lib/portal/studio-session";
import { hashAccessCode, isAccessCode } from "@/lib/portal/token";

export async function POST(request: Request) {
  const limited = rateLimit(request, {
    prefix: "portal-session",
    limit: 10,
    windowMs: 15 * 60 * 1000,
  });
  if (limited) return limited;

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return privateJson({ error: "invalid_json" }, 400);
  }
  const parsed = sessionBodySchema.safeParse(json);
  if (!parsed.success) {
    return privateJson({ error: zodErrorMessage(parsed.error) }, 400);
  }
  if (!isAccessCode(parsed.data.code)) {
    return privateJson({ error: "unauthorized" }, 401);
  }

  try {
    const engagement = await getCustomerEngagement(
      hashAccessCode(parsed.data.code),
      parsed.data.email,
    );
    if (!engagement) return privateJson({ error: "unauthorized" }, 401);
    return withPortalCookie(privateJson({ engagement }), parsed.data.code);
  } catch (err) {
    return portalError(err);
  }
}

export async function DELETE() {
  return clearCookie(privateJson({ ok: true }), PORTAL_COOKIE);
}

export async function GET(request: Request) {
  const code = portalCodeFromRequest(request);
  if (!code) return privateJson({ error: "unauthorized" }, 401);
  try {
    const engagement = await getCustomerEngagement(hashAccessCode(code));
    if (!engagement) return privateJson({ error: "unauthorized" }, 401);
    return privateJson({ engagement });
  } catch (err) {
    return portalError(err);
  }
}
