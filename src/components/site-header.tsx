"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { SomLogo } from "./som-logo";
import styles from "./site-header.module.css";

const primaryLinks = [
  { label: "About", href: "/about" },
  { label: "Releases", href: "/releases" },
  { label: "Music", href: "/music" },
  { label: "Blog", href: "/blog" },
  { label: "Merch", href: "/merch" },
  { label: "Partners", href: "/partners" },
  { label: "Submit", href: "/submit" },
] as const;

export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const toggle = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  function closeMenu(restoreFocus = false) {
    if (!open) return;
    setOpenPath(null);
    if (restoreFocus) toggle.current?.focus();
  }

  return (
    <header
      className={styles.header}
      data-overlay={overlay || undefined}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          closeMenu(true);
        }
      }}
      onBlur={(event) => {
        if (
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          closeMenu();
        }
      }}
    >
      <Link
        href="/"
        aria-label="Sounds of Morocco homepage"
        onNavigate={() => closeMenu()}
        aria-current={pathname === "/" ? "page" : undefined}
      >
        <SomLogo width={114} eager />
      </Link>
      <button
        ref={toggle}
        className={styles.toggle}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpenPath(open ? null : pathname)}
      >
        {open ? "Close" : "Menu"}
        {open ? (
          <X size={18} aria-hidden="true" />
        ) : (
          <Menu size={18} aria-hidden="true" />
        )}
      </button>
      <nav
        id={menuId}
        className={styles.navigation}
        aria-label="Main navigation"
        data-open={open}
      >
        <ul className={styles.primaryLinks}>
          {primaryLinks.map(({ label, href }) => (
            <li key={href}>
              <Link
                href={href}
                className={href === "/submit" ? styles.submit : undefined}
                aria-current={pathname === href ? "page" : undefined}
                onNavigate={() => closeMenu(true)}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
