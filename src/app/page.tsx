import type { Metadata } from "next";
import { MonumentalHero } from "./_monumental-hero/monumental-hero";
import { HomeContent } from "./home-content";

export const metadata: Metadata = {
  alternates: process.env.SOM_SITE_URL ? { canonical: "/" } : undefined,
};

export default function HomePage() {
  return <HomeContent hero={<MonumentalHero />} />;
}
