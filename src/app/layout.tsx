import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { siteUrl } from "@/content/site-url";
import { PageCurtain } from "@/components/page-curtain";
import { ScrollProgress } from "./scroll-progress";
import "./globals.css";
import "./brand.css";

const title = "Sounds of Morocco";
const description =
  "A Moroccan non-profit dedicated to music, culture and artistic development.";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title,
  description,
  openGraph: { type: "website", siteName: title },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <ScrollProgress />
        <PageCurtain>{children}</PageCurtain>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
