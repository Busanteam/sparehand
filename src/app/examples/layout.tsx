import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Examples with little surprise",
  description:
    "Fixed examples of enquiry records, meeting notes, and quotes SpareHand can keep when the incoming text is inconsistent.",
};

export default function ExamplesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
