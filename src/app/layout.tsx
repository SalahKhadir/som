import type { Metadata } from "next";
import { PageCurtain } from "@/components/page-curtain";
import { ScrollProgress } from "./scroll-progress";
import "./globals.css";
import "./brand.css";

const title = "Sounds of Morocco";
const description =
  "A Moroccan non-profit dedicated to music, culture and artistic development.";

export const metadata: Metadata = {
  metadataBase: process.env.SOM_SITE_URL
    ? new URL(process.env.SOM_SITE_URL)
    : undefined,
  title,
  description,
  openGraph: { type: "website", siteName: title, title, description },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <ScrollProgress />
        <PageCurtain>{children}</PageCurtain>
      </body>
    </html>
  );
}
