import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site-header";
import editorial from "../concepts/final/final.module.css";
import { FooterSlot } from "../footer-slot";
import { SecondaryFooter } from "../secondary-footer";

export default function SecondaryLayout({ children }: { children: ReactNode }) {
  return (
    <div className={editorial.page} data-theme="midnight">
      <a className="skip-link" href="#secondary-main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="secondary-main" tabIndex={-1}>
        {children}
      </main>
      <FooterSlot>
        <SecondaryFooter />
      </FooterSlot>
    </div>
  );
}
