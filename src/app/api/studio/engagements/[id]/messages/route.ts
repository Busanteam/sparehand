import { zodErrorMessage } from "@/lib/api/schemas";
import { portalError, privateJson, studioAuthorized } from "@/lib/portal/http";
import { addStudioMessage } from "@/lib/portal/repository";
import { messageBodySchema } from "@/lib/portal/schemas";
import { studioSecret } from "@/lib/portal/studio-session";

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  if (!studioSecret()) return privateJson({ error: "studio_closed" }, 503);
  if (!studioAuthorized(request)) return privateJson({ error: "unauthorized" }, 401);
  const { id: raw } = await context.params;
  if (!/^\d+$/.test(raw)) return privateJson({ error: "not_found" }, 404);
  const id = Number(raw);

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
    const messageId = await addStudioMessage(id, parsed.data.body);
    if (!messageId) return privateJson({ error: "not_found" }, 404);
    return privateJson({ ok: true });
  } catch (err) {
    return portalError(err);
  }
}
