import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How we judge a request",
  description:
    "How SpareHand decides whether a requested feature can be built, and how the idea stays private.",
};

export default function WhatsIncludedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
