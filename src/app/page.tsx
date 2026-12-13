import type { Metadata } from "next";
import { siteUrl } from "@/content/site-url";
import { AnalogEditorialHome } from "./_analog-editorial/analog-editorial-home";

export const metadata: Metadata = {
  alternates: { canonical: new URL("/", siteUrl).href },
};

export default function HomePage() {
  return <AnalogEditorialHome />;
}
