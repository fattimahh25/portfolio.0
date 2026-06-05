import { useReveal } from '../hooks/useReveal';
import styles from './About.module.css';

const skills = [
  { name: 'React.js',      type: 'Frontend Framework' },
  { name: 'JavaScript',    type: 'Core Language' },
  { name: 'HTML / CSS',    type: 'Web Fundamentals' },
  { name: 'Figma',         type: 'UI Design Tool' },
  { name: 'PHP',           type: 'Backend Language' },
  { name: 'Laravel',       type: 'PHP Framework' },
  { name: 'MySQL',         type: 'Database' },
  { name: 'SQL',           type: 'Query Language' },
  { name: 'Node.js',       type: 'Runtime' },
  { name: 'Git / GitHub',  type: 'Version Control' },
  { name: 'REST APIs',     type: 'Integration' },
  { name: 'Tailwind CSS',  type: 'Styling' },
];

export default function About() {
  const [ref1, vis1] = useReveal();
  const [ref2, vis2] = useReveal(0.15, 200);

  return (
    <section id="about" className={styles.section}>
      <div className={styles.label}><span />About me</div>
      <div className={styles.grid}>
        <div ref={ref1} className={`${styles.left} ${vis1 ? styles.visible : ''}`}>
          <h2 className={styles.title}>
            Crafting <em>experiences</em><br />that feel alive
          </h2>
          <p className={styles.text}>
            I'm Fattimah, a passionate frontend developer who believes great interfaces
            are never just functional — they're felt. I bring designs to life with clean
            code, thoughtful interactions, and attention to every detail.
          </p>
          <p className={styles.text}>
            Currently pursuing my degree and building real-world projects that solve real
            problems. I love the intersection of design and engineering where beautiful
            things actually work.
          </p>
          <div className={styles.stats}>
            <div><div className={styles.num}>4+</div><div className={styles.statLabel}>Projects shipped</div></div>
            <div><div className={styles.num}>2</div><div className={styles.statLabel}>Years building</div></div>
            <div><div className={styles.num}>∞</div><div className={styles.statLabel}>Coffee consumed</div></div>
            <div><div className={styles.num}>100%</div><div className={styles.statLabel}>Passion &amp; drive</div></div>
          </div>
        </div>

        <div ref={ref2} className={`${styles.skillsGrid} ${vis2 ? styles.visible : ''}`}>
          {skills.map((s) => (
            <div key={s.name} className={styles.skillItem}>
              <div className={styles.skillName}>{s.name}</div>
              <div className={styles.skillType}>{s.type}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
