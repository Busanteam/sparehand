/** Team email contains the company name and the fact of a submission, never the idea. */
export function teamNotice(company: string) {
  return {
    company,
    topic: "Confidential feature request",
    message:
      "A company submitted a confidential feature request. The idea is stored only in the SpareHand portal and is not included in this email.",
    _subject: "[SpareHand] Confidential request received",
    source: "sparehand.vercel.app",
  };
}
