import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.bgText} aria-hidden="true">FATTIMAH</div>
      <p className={styles.eyebrow}>Frontend Developer &amp; UI Designer</p>
      <h1 className={styles.title}>
        Building<br />
        <em>Beautiful</em><br />
        Digital Things
      </h1>
      <div className={styles.sub}>
        <p className={styles.desc}>
          I craft clean, purposeful digital experiences that connect people to what matters.
          Based in Pakistan — open to global opportunities.
        </p>
        <div className={styles.cta}>
          <a href="#work" className={`${styles.btn} ${styles.btnPrimary}`}>View Work</a>
          <a href="#contact" className={`${styles.btn} ${styles.btnGhost}`}>Get in Touch</a>
        </div>
      </div>
      <div className={styles.scrollHint} aria-hidden="true">
        <div className={styles.scrollLine} />
        <span className={styles.scrollText}>Scroll</span>
      </div>
    </section>
  );
}
