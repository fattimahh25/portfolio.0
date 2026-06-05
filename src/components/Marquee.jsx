import styles from './Marquee.module.css';

const skills = [
  'React.js', 'JavaScript', 'HTML & CSS', 'Node.js', 'UI Design',
  'Figma', 'Git & GitHub', 'PHP', 'Laravel', 'MySQL', 'SQL',
  'Responsive Design', 'REST APIs', 'Tailwind CSS',
];

export default function Marquee() {
  const doubled = [...skills, ...skills];
  return (
    <div className={styles.track} aria-hidden="true">
      <div className={styles.inner}>
        {doubled.map((s, i) => (
          <span key={i} className={styles.item}>
            <span className={styles.dot} />{s}
          </span>
        ))}
      </div>
    </div>
  );
}
