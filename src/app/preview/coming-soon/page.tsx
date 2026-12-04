import type { Metadata } from "next";
import { ComingSoon } from "@/components/coming-soon/coming-soon";

export const metadata: Metadata = {
  title: "Sounds of Morocco — Coming Soon",
  description: "Sounds of Morocco is preparing a new digital experience.",
  robots: { index: false, follow: false },
};

export default function ComingSoonPreviewPage() {
  return <ComingSoon />;
}
