import { rateLimit } from "@/lib/api/rate-limit";
import { zodErrorMessage } from "@/lib/api/schemas";
import { portalCodeFromRequest, portalError, privateJson } from "@/lib/portal/http";
import { addCustomerMessage } from "@/lib/portal/repository";
import { messageBodySchema } from "@/lib/portal/schemas";
import { hashAccessCode } from "@/lib/portal/token";

export async function POST(request: Request) {
  const limited = rateLimit(request, {
    prefix: "portal-message",
    limit: 30,
    windowMs: 60 * 60 * 1000,
  });
  if (limited) return limited;

  const code = portalCodeFromRequest(request);
  if (!code) return privateJson({ error: "unauthorized" }, 401);

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return privateJson({ error: "invalid_json" }, 400);
  }
  const parsed = messageBodySchema.safeParse(json);
  if (!parsed.success) {
    return privateJson({ error: zodErrorMessage(parsed.error) }, 400);
  }

  try {
    const id = await addCustomerMessage(hashAccessCode(code), parsed.data.body);
    if (!id) return privateJson({ error: "unauthorized" }, 401);
    return privateJson({ ok: true });
  } catch (err) {
    return portalError(err);
  }
}
