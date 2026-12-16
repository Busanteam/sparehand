import { zodErrorMessage } from "@/lib/api/schemas";
import { portalError, privateJson, studioAuthorized } from "@/lib/portal/http";
import {
  getStudioEngagement,
  publishDesign,
  publishVerdict,
  saveDesignDraft,
  saveNotes,
  saveVerdictDraft,
  setEngagementStatus,
  startReview,
} from "@/lib/portal/repository";
import { studioPatchSchema } from "@/lib/portal/schemas";
import { studioSecret } from "@/lib/portal/studio-session";

function engagementId(raw: string) {
  if (!/^\d+$/.test(raw)) return null;
  const id = Number(raw);
  if (!Number.isSafeInteger(id) || id < 1) return null;
  return id;
}

async function guard(request: Request) {
  if (!studioSecret()) return privateJson({ error: "studio_closed" }, 503);
  if (!studioAuthorized(request)) return privateJson({ error: "unauthorized" }, 401);
  return null;
}

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const denied = await guard(request);
  if (denied) return denied;
  const { id: raw } = await context.params;
  const id = engagementId(raw);
  if (!id) return privateJson({ error: "not_found" }, 404);
  try {
    const engagement = await getStudioEngagement(id);
    if (!engagement) return privateJson({ error: "not_found" }, 404);
    return privateJson({ engagement });
  } catch (err) {
    return portalError(err);
  }
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const denied = await guard(request);
  if (denied) return denied;
  const { id: raw } = await context.params;
  const id = engagementId(raw);
  if (!id) return privateJson({ error: "not_found" }, 404);

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return privateJson({ error: "invalid_json" }, 400);
  }
  const parsed = studioPatchSchema.safeParse(json);
  if (!parsed.success) {
    return privateJson({ error: zodErrorMessage(parsed.error) }, 400);
  }

  try {
    const body = parsed.data;
    let ok = false;
    if (body.action === "start_review") ok = await startReview(id);
    if (body.action === "save_verdict") {
      ok = await saveVerdictDraft(id, body.verdict, body.summary, body.reasons);
    }
    if (body.action === "save_design") ok = await saveDesignDraft(id, body.design);
    if (body.action === "save_notes") ok = await saveNotes(id, body.notes);
    if (body.action === "publish_verdict") {
      ok = await publishVerdict(id, body.verdict, body.summary, body.reasons);
    }
    if (body.action === "publish_design") ok = await publishDesign(id, body.design);
    if (body.action === "set_status") ok = await setEngagementStatus(id, body.status);
    if (!ok) return privateJson({ error: "not_ready" }, 409);
    const engagement = await getStudioEngagement(id);
    return privateJson({ ok: true, engagement });
  } catch (err) {
    return portalError(err);
  }
}
