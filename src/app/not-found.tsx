import { CurtainLink as Link } from "@/components/page-curtain";
import { ArrowLeft } from "lucide-react";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className={styles.page}>
      <div className={styles.field} aria-hidden="true" />
      <div className={styles.content}>
        <h1>
          <span className={styles.code}>404</span>
          <span className={styles.headline}>This frequency doesn&apos;t exist.</span>
        </h1>
        <p className={styles.message}>The page you&apos;re looking for isn&apos;t here.</p>
        <Link className={styles.home} href="/">
          <ArrowLeft size={18} aria-hidden="true" />
          Back to SOM
        </Link>
      </div>
    </main>
  );
}
