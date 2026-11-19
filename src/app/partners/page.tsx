import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { EditorialHeader } from "../concepts/final/experimental-editorial";
import editorial from "../concepts/final/final.module.css";
import { HomeFooter } from "../home-footer";
import { PartnerGallery } from "./partner-gallery";
import styles from "./partners.module.css";

export const metadata: Metadata = {
  title: "Partners & Collaborations | Sounds of Morocco",
  description:
    "Meet the label and store partners working with Sounds of Morocco and get in touch about a collaboration.",
};

export default function PartnersPage() {
  return (
    <div className={editorial.page} data-theme="midnight">
      <a className="skip-link" href="#partners-main">
        Skip to content
      </a>
      <EditorialHeader page="partners" />
      <main id="partners-main" tabIndex={-1} className={styles.main}>
        <header className={styles.hero}>
          <p className={styles.identifier}>
            SOM <span>/</span> NETWORK
          </p>
          <h1>
            PARTNERS <em>&amp;</em>
            <br />
            COLLABORATIONS
          </h1>
        </header>
        <section className={styles.about} aria-labelledby="about-title">
          <h2 id="about-title">
            About our
            <br />
            collaborations
          </h2>
          <div className={styles.copy}>
            <p>
              Our collaborations range from independent labels and distributors
              to digital streaming platforms and cultural institutions.
            </p>
            <p>
              We share a commitment to artistic integrity, cultural
              authenticity, and the development of emerging talent. We
              co-release music and co-produce events with local music
              communities. Our distribution networks connect Moroccan artists
              with international audiences.
            </p>
          </div>
        </section>
        <PartnerGallery category="label" title="Label Partners" />
        <PartnerGallery category="store" title="Label Store Partners" />
        <section className={styles.invitation} aria-labelledby="invite-title">
          <h2 id="invite-title">
            PARTNER <em>WITH US</em>
          </h2>
          <div>
            <p>
              Have a release, showcase, or residency in mind? We welcome
              collaboration enquiries from labels, platforms, brands, and
              cultural institutions.
            </p>
            <a href="mailto:contact@soundsofmorocco.com">
              Email Sounds of Morocco{" "}
              <ArrowUpRight size={19} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}
