import type { Metadata } from "next";
import { PageShell } from "../page-shell";

export const metadata: Metadata = { title: "Merch | Sounds of Morocco" };

export default function Page() {
  return <PageShell heading="MERCH" identifier="SHOP" />;
}
