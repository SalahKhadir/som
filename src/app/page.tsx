import type { Metadata } from "next";
import { AnalogEditorialHome } from "./_analog-editorial/analog-editorial-home";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return <AnalogEditorialHome />;
}
