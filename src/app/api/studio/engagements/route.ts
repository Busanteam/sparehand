import { portalError, privateJson, studioAuthorized } from "@/lib/portal/http";
import { listStudioEngagements } from "@/lib/portal/repository";
import { studioSecret } from "@/lib/portal/studio-session";

export async function GET(request: Request) {
  if (!studioSecret()) return privateJson({ error: "studio_closed" }, 503);
  if (!studioAuthorized(request)) return privateJson({ error: "unauthorized" }, 401);
  try {
    const url = new URL(request.url);
    const queue = await listStudioEngagements(url.searchParams.get("cursor"));
    return privateJson(queue);
  } catch (err) {
    return portalError(err);
  }
}
