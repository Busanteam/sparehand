import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "What SpareHand will build",
  description:
    "How SpareHand decides which customer requests can become a real service, and how the idea stays private.",
};

export default function WhatsIncludedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
