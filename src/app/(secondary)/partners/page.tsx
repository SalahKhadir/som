import type { Metadata } from "next";
import { siteUrl } from "@/content/site-url";
import { ArrowUpRight } from "lucide-react";
import { Exposure } from "../../_analog-editorial/exposure";
import { SectionHeadingLine as Line } from "../../_scroll-story/section-heading-line";
import editorial from "../../_analog-editorial/print.module.css";
import { PartnerGallery } from "./partner-gallery";
import styles from "./partners.module.css";

export const metadata: Metadata = {
  alternates: { canonical: new URL("/partners", siteUrl).href },
  title: "Partners & Collaborations | Sounds of Morocco",
  description:
    "Meet the organisation and store partners working with Sounds of Morocco and get in touch about a collaboration.",
};

export default function PartnersPage() {
  return (
    <article className={editorial.secondary} aria-labelledby="partners-title">
      <div className={styles.main}>
        <header className={styles.hero}>
          <h1 id="partners-title">
            <span className="sound-in">Partners</span>{" "}
            <em className="sound-in">&amp; collaborations</em>
          </h1>
          <div className={styles.signal} aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <p>
            We co-release music with independent labels, co-produce events with
            local music communities, and work with distributors to bring Moroccan
            artists to listeners worldwide.
          </p>
        </header>
        <PartnerGallery category="organisation" title="Organisation Partners" />
        <PartnerGallery category="store" title="Label Store Partners" />
        <section className={styles.invitation} aria-labelledby="invite-title">
          <h2 id="invite-title"><Line>Partner <em>with us</em></Line></h2>
          <div>
            <p>
              Have a release, showcase, or residency in mind? We welcome
              collaboration enquiries from labels, platforms, brands, and
              cultural institutions.
            </p>
            <a href="mailto:contact@soundsofmorocco.com">
              Email Sounds of Morocco <ArrowUpRight size={19} aria-hidden="true" />
            </a>
          </div>
        </section>
      </div>
      <Exposure fromTop />
    </article>
  );
}
