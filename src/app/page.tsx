import type { Metadata } from "next";
import { AnalogEditorialHome } from "./_analog-editorial/analog-editorial-home";

export const metadata: Metadata = {
  alternates: process.env.SOM_SITE_URL ? { canonical: "/" } : undefined,
};

export default function HomePage() {
  return <AnalogEditorialHome />;
}
