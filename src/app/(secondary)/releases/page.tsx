import type { Metadata } from "next";
import { PageShell } from "../page-shell";

export const metadata: Metadata = { title: "Releases | Sounds of Morocco" };

export default function Page() {
  return <PageShell heading="RELEASES" identifier="LABEL CATALOGUE" />;
}
