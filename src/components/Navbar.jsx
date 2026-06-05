import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>Fattimah.</div>
      <ul className={styles.links}>
        <li><a href="#about">About</a></li>
        <li><a href="#work">Work</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <div className={styles.available}>
        <span className={styles.dot} />
        Available for work
      </div>
    </nav>
  );
}
