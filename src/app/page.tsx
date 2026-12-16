import type { Metadata } from "next";
import { home } from "@/content/home";
import { siteUrl } from "@/content/site-url";
import { AnalogEditorialHome } from "./_analog-editorial/analog-editorial-home";

const name = "Sounds of Morocco";
const title = "Sounds of Morocco | Music Nonprofit & Independent Label";
const description =
  "Sounds of Morocco supports electronic and traditional musicians through artist residencies, workshops and an independent record label based in Rabat.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: siteUrl },
  openGraph: { type: "website", siteName: name, url: siteUrl, title, description },
  twitter: { card: "summary_large_image", title, description },
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name,
  url: siteUrl.href,
  publisher: {
    "@type": "Organization",
    name,
    alternateName: "SOM",
    url: siteUrl.href,
    logo: new URL("/icon.png", siteUrl).href,
    description,
    sameAs: home.socialLinks.map(({ url }) => url),
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(website).replace(/</g, "\\u003c"),
        }}
      />
      <AnalogEditorialHome />
    </>
  );
}
