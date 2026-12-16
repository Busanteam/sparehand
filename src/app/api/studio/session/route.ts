import { rateLimit } from "@/lib/api/rate-limit";
import { zodErrorMessage } from "@/lib/api/schemas";
import {
  clearCookie,
  privateJson,
  studioAuthorized,
  withStudioCookie,
} from "@/lib/portal/http";
import { studioLoginSchema } from "@/lib/portal/schemas";
import {
  passwordsMatch,
  signStudioSession,
  STUDIO_COOKIE,
  studioSecret,
} from "@/lib/portal/studio-session";

export async function GET(request: Request) {
  if (!studioSecret()) return privateJson({ error: "studio_closed" }, 503);
  return privateJson({ authenticated: studioAuthorized(request) });
}

export async function POST(request: Request) {
  const secret = studioSecret();
  if (!secret) return privateJson({ error: "studio_closed" }, 503);

  const limited = rateLimit(request, {
    prefix: "studio-login",
    limit: 8,
    windowMs: 15 * 60 * 1000,
  });
  if (limited) return limited;

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return privateJson({ error: "invalid_json" }, 400);
  }
  const parsed = studioLoginSchema.safeParse(json);
  if (!parsed.success) {
    return privateJson({ error: zodErrorMessage(parsed.error) }, 400);
  }
  if (!passwordsMatch(parsed.data.password, secret)) {
    return privateJson({ error: "unauthorized" }, 401);
  }
  return withStudioCookie(privateJson({ ok: true }), signStudioSession(secret));
}

export async function DELETE() {
  return clearCookie(privateJson({ ok: true }), STUDIO_COOKIE);
}
