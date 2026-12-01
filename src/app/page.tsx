import type { Metadata } from "next";
import { ChromaticSandsHero } from "./_chromatic-sands/chromatic-sands-hero";
import { HomeContent } from "./home-content";

export const metadata: Metadata = {
  alternates: process.env.SOM_SITE_URL ? { canonical: "/" } : undefined,
};

export default function HomePage() {
  return <HomeContent hero={<ChromaticSandsHero />} />;
}
