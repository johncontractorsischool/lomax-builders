import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./legal-page.module.css";

export default function LegalPage({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/" aria-label="Lomax Builders home">
            <Image
              className={styles.logo}
              src="/images/lomax-logo-light-grey.png"
              alt="Lomax Builders"
              width={3915}
              height={2375}
              loading="eager"
            />
          </Link>
          <Link className={styles.contactLink} href="/#project-form">
            Contact us
          </Link>
        </div>
      </header>
      <main className={styles.content}>
        <header className={styles.title}>
          <p className={styles.company}>Lomax Builders Inc.</p>
          <h1>{title}</h1>
          <p className={styles.effectiveDate}>
            Effective Date: <time dateTime="2026-12-01">December 1, 2026</time>
          </p>
        </header>
        <article className={styles.copy}>{children}</article>
      </main>
      <footer className={styles.footer}>
        <span>© {new Date().getFullYear()} Lomax Builders Inc.</span>
        <nav aria-label="Legal">
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms">Terms &amp; Conditions</Link>
          <Link href="/">Back to home</Link>
        </nav>
      </footer>
    </div>
  );
}
