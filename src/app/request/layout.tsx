import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Send a feature request",
  description:
    "Privately send the feature your company needs. SpareHand reviews it, then designs and builds the service.",
  robots: { index: true, follow: true },
};

export default function RequestLayout({ children }: { children: React.ReactNode }) {
  return children;
}
