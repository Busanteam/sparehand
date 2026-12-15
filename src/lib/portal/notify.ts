import { teamNotice } from "@/lib/portal/notice";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xaqvlvnq";

export async function notifyTeamOfRequest(company: string) {
  const notice = teamNotice(company);
  try {
    await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(notice),
    });
  } catch {
    console.error("[portal]", "notify_failed");
  }
}
