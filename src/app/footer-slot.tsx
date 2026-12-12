"use client";

import type { ReactNode } from "react";
import { useSelectedLayoutSegment } from "next/navigation";

/** Merch is a single full-screen poster, so it ends without the site footer. */
export function FooterSlot({ children }: { children: ReactNode }) {
  return useSelectedLayoutSegment() === "merch" ? null : children;
}
