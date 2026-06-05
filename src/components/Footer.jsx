import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span className={styles.name}>Fattimah.</span>
      <span className={styles.copy}>© 2025 — Designed &amp; built with love</span>
    </footer>
  );
}
