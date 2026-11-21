import type { Metadata } from "next";
import { PageShell } from "../page-shell";

export const metadata: Metadata = {
  title: "Submit a Demo | Sounds of Morocco",
};

export default function Page() {
  return <PageShell heading="SUBMIT A DEMO" identifier="ARTIST SUBMISSIONS" />;
}
