import { useReveal } from '../hooks/useReveal';
import styles from './Projects.module.css';

const projects = [
  {
    num: 'Project 01',
    name: 'Campus Connect',
    desc: 'A university social platform bridging the gap between students, clubs, and campus events. Features real-time feeds, event management, club discovery, and student networking — making campus life more connected and vibrant.',
    tags: [{ label: 'Featured', cls: 'tagBlue' }, { label: 'Full-Stack', cls: 'tagGold' }],
    tech: ['React', 'JSON', 'Responsive UI'],
    visual: 'visCampus',
    featured: true,
    link: 'https://campus-connect-creative-spark.vercel.app/',
  },
  {
    num: 'Project 02',
    name: 'Flavor Find',
    desc: 'A smart food discovery app that helps users explore cuisines, find recipes based on available ingredients, and discover restaurants. Personalized recommendations make every meal an adventure.',
    tags: [{ label: 'Food & Discovery', cls: 'tagOrange' }],
    tech: ['React', 'API Integration', 'CSS3'],
    visual: 'visFlavor',
    link: 'https://recipe-finder-flavor-find.vercel.app/',
  },
  {
    num: 'Project 03',
    name: 'The Cake Shop',
    desc: 'A full e-commerce platform for a nationwide cake brand. Features product browsing by category, event-based ordering (birthdays, weddings, engagements), cart & wishlist, GeoLocation delivery, and an interactive online store with zoom previews.',
    tags: [{ label: 'E-Commerce', cls: 'tagPink' }],
    tech: ['HTML', 'CSS', 'JavaScript', 'GeoLocation API'],
    visual: 'visCake',
    link: 'https://e-project-omega.vercel.app/',
  },
  {
    num: 'Project 04',
    name: 'Task Manager',
    desc: 'A real-time task management app built with JavaScript and Firebase. Create, update, and track tasks with live sync across devices — making productivity seamless and collaborative.',
    tags: [{ label: 'Productivity', cls: 'tagGold' }],
    tech: ['JavaScript', 'Firebase', 'CSS'],
    visual: 'visTask',
    link: 'https://task-management-one-rho.vercel.app/',
  },
  {
    num: 'Project 05',
    name: 'Firebase Portfolio',
    desc: 'A hand-crafted personal portfolio with editorial aesthetics, smooth animations, and thoughtful design. Built to showcase work and personality — because how you present matters as much as what you present.',
    tags: [{ label: 'Personal', cls: 'tagGold' }],
    tech: ['React', 'Vite', 'CSS Modules'],
    visual: 'visPortfolio',
    link: '#',
  },
];

/* ─── Project Thumbnail SVGs ─── */
function CampusThumb() {
  return (
    <svg viewBox="0 0 600 340" xmlns="http://www.w3.org/2000/svg" className={styles.thumb}>
      {/* background */}
      <rect width="600" height="340" fill="#0d1b2e"/>
      {/* top navbar */}
      <rect width="600" height="44" fill="#0a1628"/>
      <circle cx="22" cy="22" r="10" fill="#1e3a5f"/>
      <rect x="40" y="16" width="80" height="12" rx="6" fill="#1e3a5f"/>
      <rect x="440" y="14" width="60" height="16" rx="8" fill="#2563eb" opacity="0.9"/>
      <rect x="510" y="16" width="70" height="12" rx="6" fill="#1e3a5f"/>
      {/* hero banner */}
      <rect x="20" y="60" width="560" height="90" rx="8" fill="#112240"/>
      <rect x="36" y="76" width="160" height="16" rx="4" fill="#93c5fd" opacity="0.9"/>
      <rect x="36" y="100" width="220" height="10" rx="3" fill="#475569" opacity="0.8"/>
      <rect x="36" y="118" width="180" height="10" rx="3" fill="#475569" opacity="0.5"/>
      <rect x="36" y="136" width="72" height="24" rx="12" fill="#2563eb"/>
      <circle cx="480" cy="105" r="35" fill="#1e3a5f" opacity="0.7"/>
      <text x="480" y="112" textAnchor="middle" fontSize="26" fill="#93c5fd">🎓</text>
      {/* cards row */}
      <rect x="20" y="166" width="172" height="90" rx="8" fill="#112240"/>
      <rect x="36" y="180" width="60" height="8" rx="3" fill="#93c5fd" opacity="0.7"/>
      <rect x="36" y="196" width="140" height="6" rx="3" fill="#475569" opacity="0.6"/>
      <rect x="36" y="210" width="110" height="6" rx="3" fill="#475569" opacity="0.4"/>
      <rect x="36" y="230" width="50" height="16" rx="8" fill="#1e3a5f"/>
      <text x="61" y="242" textAnchor="middle" fontSize="9" fill="#93c5fd">Events</text>

      <rect x="204" y="166" width="172" height="90" rx="8" fill="#112240"/>
      <rect x="220" y="180" width="60" height="8" rx="3" fill="#93c5fd" opacity="0.7"/>
      <rect x="220" y="196" width="140" height="6" rx="3" fill="#475569" opacity="0.6"/>
      <rect x="220" y="210" width="110" height="6" rx="3" fill="#475569" opacity="0.4"/>
      <rect x="220" y="230" width="50" height="16" rx="8" fill="#1e3a5f"/>
      <text x="245" y="242" textAnchor="middle" fontSize="9" fill="#93c5fd">Clubs</text>

      <rect x="388" y="166" width="192" height="90" rx="8" fill="#112240"/>
      <rect x="404" y="180" width="60" height="8" rx="3" fill="#93c5fd" opacity="0.7"/>
      <rect x="404" y="196" width="160" height="6" rx="3" fill="#475569" opacity="0.6"/>
      <rect x="404" y="210" width="130" height="6" rx="3" fill="#475569" opacity="0.4"/>
      <rect x="404" y="230" width="50" height="16" rx="8" fill="#1e3a5f"/>
      <text x="429" y="242" textAnchor="middle" fontSize="9" fill="#93c5fd">Network</text>

      {/* feed section */}
      <rect x="20" y="268" width="380" height="56" rx="8" fill="#112240"/>
      <circle cx="42" cy="288" r="10" fill="#1e3a5f"/>
      <rect x="60" y="282" width="100" height="8" rx="3" fill="#93c5fd" opacity="0.6"/>
      <rect x="60" y="298" width="300" height="6" rx="3" fill="#475569" opacity="0.5"/>
      <rect x="60" y="310" width="200" height="6" rx="3" fill="#475569" opacity="0.3"/>

      <rect x="412" y="268" width="168" height="56" rx="8" fill="#2563eb" opacity="0.15"/>
      <text x="496" y="302" textAnchor="middle" fontSize="22" fill="#93c5fd">📢</text>
    </svg>
  );
}

function FlavorThumb() {
  return (
    <svg viewBox="0 0 600 340" xmlns="http://www.w3.org/2000/svg" className={styles.thumb}>
      <rect width="600" height="340" fill="#1a0a00"/>
      {/* navbar */}
      <rect width="600" height="44" fill="#120700"/>
      <rect x="16" y="14" width="100" height="16" rx="8" fill="#7c2d12" opacity="0.8"/>
      <rect x="440" y="14" width="56" height="16" rx="8" fill="#ea580c"/>
      <rect x="506" y="16" width="78" height="12" rx="6" fill="#7c2d12" opacity="0.5"/>
      {/* search bar */}
      <rect x="20" y="58" width="560" height="36" rx="18" fill="#2c1100"/>
      <text x="42" y="80" fontSize="14" fill="#9a3412" opacity="0.8">🔍</text>
      <rect x="64" y="69" width="200" height="10" rx="5" fill="#7c2d12" opacity="0.4"/>
      {/* hero recipe card */}
      <rect x="20" y="106" width="350" height="180" rx="10" fill="#2c1100"/>
      <rect x="20" y="106" width="350" height="110" rx="10" fill="#3d1600"/>
      <text x="195" y="170" textAnchor="middle" fontSize="50" fill="#fdba74">🍜</text>
      <rect x="36" y="228" width="140" height="12" rx="4" fill="#ea580c" opacity="0.8"/>
      <rect x="36" y="248" width="200" height="8" rx="3" fill="#7c2d12" opacity="0.6"/>
      <rect x="36" y="264" width="160" height="8" rx="3" fill="#7c2d12" opacity="0.4"/>
      <rect x="36" y="280" width="60" height="18" rx="9" fill="#ea580c" opacity="0.9"/>
      <text x="66" y="293" textAnchor="middle" fontSize="9" fill="white">Recipe</text>
      {/* side cards */}
      <rect x="384" y="106" width="196" height="86" rx="8" fill="#2c1100"/>
      <text x="440" y="158" textAnchor="middle" fontSize="32" fill="#fdba74">🍕</text>
      <rect x="464" y="136" width="100" height="10" rx="4" fill="#ea580c" opacity="0.7"/>
      <rect x="464" y="154" width="80" height="8" rx="3" fill="#7c2d12" opacity="0.5"/>
      <rect x="464" y="168" width="60" height="8" rx="3" fill="#7c2d12" opacity="0.3"/>

      <rect x="384" y="200" width="196" height="86" rx="8" fill="#2c1100"/>
      <text x="440" y="252" textAnchor="middle" fontSize="32" fill="#fdba74">🍣</text>
      <rect x="464" y="230" width="100" height="10" rx="4" fill="#ea580c" opacity="0.7"/>
      <rect x="464" y="248" width="80" height="8" rx="3" fill="#7c2d12" opacity="0.5"/>
      <rect x="464" y="262" width="60" height="8" rx="3" fill="#7c2d12" opacity="0.3"/>
      {/* tags */}
      <rect x="20" y="298" width="64" height="20" rx="10" fill="#ea580c" opacity="0.2"/>
      <text x="52" y="312" textAnchor="middle" fontSize="9" fill="#fb923c">Italian</text>
      <rect x="92" y="298" width="64" height="20" rx="10" fill="#ea580c" opacity="0.2"/>
      <text x="124" y="312" textAnchor="middle" fontSize="9" fill="#fb923c">Japanese</text>
      <rect x="164" y="298" width="64" height="20" rx="10" fill="#ea580c" opacity="0.2"/>
      <text x="196" y="312" textAnchor="middle" fontSize="9" fill="#fb923c">Mexican</text>
    </svg>
  );
}

function CakeThumb() {
  return (
    <svg viewBox="0 0 600 340" xmlns="http://www.w3.org/2000/svg" className={styles.thumb}>
      <rect width="600" height="340" fill="#1a0a12"/>
      {/* navbar */}
      <rect width="600" height="44" fill="#12070d"/>
      <rect x="16" y="14" width="120" height="16" rx="8" fill="#831843" opacity="0.8"/>
      <rect x="420" y="14" width="70" height="16" rx="8" fill="#db2777"/>
      <rect x="500" y="16" width="84" height="12" rx="6" fill="#831843" opacity="0.5"/>
      {/* featured banner */}
      <rect x="20" y="58" width="560" height="100" rx="10" fill="#2d0a1e"/>
      <text x="300" y="125" textAnchor="middle" fontSize="60" fill="#f9a8d4">🎂</text>
      <rect x="40" y="72" width="120" height="16" rx="4" fill="#db2777" opacity="0.9"/>
      <rect x="40" y="96" width="180" height="10" rx="3" fill="#831843" opacity="0.6"/>
      <rect x="40" y="114" width="140" height="10" rx="3" fill="#831843" opacity="0.4"/>
      <rect x="40" y="134" width="80" height="24" rx="12" fill="#db2777"/>
      {/* product grid */}
      <rect x="20" y="172" width="126" height="130" rx="8" fill="#2d0a1e"/>
      <rect x="20" y="172" width="126" height="80" rx="8" fill="#3d0a28"/>
      <text x="83" y="220" textAnchor="middle" fontSize="30" fill="#f9a8d4">🧁</text>
      <rect x="30" y="264" width="80" height="8" rx="3" fill="#db2777" opacity="0.7"/>
      <rect x="30" y="280" width="60" height="6" rx="3" fill="#831843" opacity="0.5"/>

      <rect x="158" y="172" width="126" height="130" rx="8" fill="#2d0a1e"/>
      <rect x="158" y="172" width="126" height="80" rx="8" fill="#3d0a28"/>
      <text x="221" y="220" textAnchor="middle" fontSize="30" fill="#f9a8d4">🎂</text>
      <rect x="168" y="264" width="80" height="8" rx="3" fill="#db2777" opacity="0.7"/>
      <rect x="168" y="280" width="60" height="6" rx="3" fill="#831843" opacity="0.5"/>

      <rect x="296" y="172" width="126" height="130" rx="8" fill="#2d0a1e"/>
      <rect x="296" y="172" width="126" height="80" rx="8" fill="#3d0a28"/>
      <text x="359" y="220" textAnchor="middle" fontSize="30" fill="#f9a8d4">🍰</text>
      <rect x="306" y="264" width="80" height="8" rx="3" fill="#db2777" opacity="0.7"/>
      <rect x="306" y="280" width="60" height="6" rx="3" fill="#831843" opacity="0.5"/>

      {/* cart sidebar */}
      <rect x="434" y="172" width="146" height="130" rx="8" fill="#2d0a1e"/>
      <rect x="448" y="184" width="80" height="10" rx="3" fill="#f9a8d4" opacity="0.8"/>
      <rect x="448" y="202" width="118" height="1" fill="#831843" opacity="0.5"/>
      <rect x="448" y="212" width="40" height="8" rx="3" fill="#831843" opacity="0.5"/>
      <rect x="520" y="210" width="32" height="10" rx="3" fill="#db2777" opacity="0.7"/>
      <rect x="448" y="228" width="40" height="8" rx="3" fill="#831843" opacity="0.5"/>
      <rect x="520" y="226" width="32" height="10" rx="3" fill="#db2777" opacity="0.7"/>
      <rect x="448" y="250" width="118" height="1" fill="#831843" opacity="0.5"/>
      <rect x="448" y="262" width="118" height="28" rx="14" fill="#db2777"/>
      <text x="507" y="281" textAnchor="middle" fontSize="10" fill="white">Checkout →</text>
    </svg>
  );
}

function TaskThumb() {
  return (
    <svg viewBox="0 0 600 340" xmlns="http://www.w3.org/2000/svg" className={styles.thumb}>
      <rect width="600" height="340" fill="#0d1117"/>
      {/* sidebar */}
      <rect width="180" height="340" fill="#090d13"/>
      <rect x="16" y="20" width="100" height="16" rx="8" fill="#1f6feb" opacity="0.9"/>
      <rect x="16" y="56" width="148" height="36" rx="8" fill="#1f6feb" opacity="0.15"/>
      <circle cx="34" cy="74" r="8" fill="#1f6feb" opacity="0.5"/>
      <rect x="50" y="70" width="70" height="10" rx="3" fill="#58a6ff" opacity="0.8"/>
      <rect x="16" y="100" width="148" height="36" rx="8" fill="transparent"/>
      <circle cx="34" cy="118" r="8" fill="#3d444d" opacity="0.5"/>
      <rect x="50" y="114" width="60" height="10" rx="3" fill="#3d444d" opacity="0.6"/>
      <rect x="16" y="144" width="148" height="36" rx="8" fill="transparent"/>
      <circle cx="34" cy="162" r="8" fill="#3d444d" opacity="0.5"/>
      <rect x="50" y="158" width="80" height="10" rx="3" fill="#3d444d" opacity="0.6"/>
      <rect x="16" y="188" width="148" height="36" rx="8" fill="transparent"/>
      <circle cx="34" cy="206" r="8" fill="#3d444d" opacity="0.5"/>
      <rect x="50" y="202" width="55" height="10" rx="3" fill="#3d444d" opacity="0.6"/>
      {/* firebase badge */}
      <rect x="16" y="290" width="148" height="34" rx="8" fill="#ff6d00" opacity="0.1"/>
      <text x="90" y="312" textAnchor="middle" fontSize="10" fill="#ff6d00" opacity="0.9">🔥 Firebase Live</text>
      {/* main content */}
      <rect x="196" y="16" width="388" height="44" rx="8" fill="#161b22"/>
      <rect x="212" y="28" width="120" height="12" rx="4" fill="#58a6ff" opacity="0.8"/>
      <rect x="508" y="26" width="60" height="16" rx="8" fill="#1f6feb"/>
      <text x="538" y="38" textAnchor="middle" fontSize="9" fill="white">+ New Task</text>
      {/* kanban columns */}
      <rect x="196" y="72" width="116" height="20" rx="4" fill="#1f6feb" opacity="0.15"/>
      <text x="254" y="86" textAnchor="middle" fontSize="10" fill="#58a6ff">To Do  3</text>
      <rect x="196" y="100" width="116" height="62" rx="6" fill="#161b22"/>
      <rect x="206" y="110" width="80" height="8" rx="3" fill="#3d444d" opacity="0.8"/>
      <rect x="206" y="126" width="96" height="6" rx="3" fill="#3d444d" opacity="0.5"/>
      <rect x="206" y="140" width="60" height="14" rx="7" fill="#1f6feb" opacity="0.3"/>
      <rect x="196" y="170" width="116" height="62" rx="6" fill="#161b22"/>
      <rect x="206" y="180" width="70" height="8" rx="3" fill="#3d444d" opacity="0.8"/>
      <rect x="206" y="196" width="96" height="6" rx="3" fill="#3d444d" opacity="0.5"/>
      <rect x="206" y="210" width="60" height="14" rx="7" fill="#e36209" opacity="0.3"/>
      <rect x="196" y="240" width="116" height="62" rx="6" fill="#161b22"/>
      <rect x="206" y="250" width="90" height="8" rx="3" fill="#3d444d" opacity="0.8"/>
      <rect x="206" y="266" width="80" height="6" rx="3" fill="#3d444d" opacity="0.5"/>
      <rect x="206" y="280" width="60" height="14" rx="7" fill="#da3633" opacity="0.3"/>

      <rect x="324" y="72" width="116" height="20" rx="4" fill="#238636" opacity="0.2"/>
      <text x="382" y="86" textAnchor="middle" fontSize="10" fill="#3fb950">In Progress  2</text>
      <rect x="324" y="100" width="116" height="62" rx="6" fill="#161b22"/>
      <rect x="334" y="110" width="80" height="8" rx="3" fill="#3d444d" opacity="0.8"/>
      <rect x="334" y="126" width="96" height="6" rx="3" fill="#3d444d" opacity="0.5"/>
      <rect x="334" y="140" width="60" height="14" rx="7" fill="#238636" opacity="0.3"/>
      <rect x="324" y="170" width="116" height="62" rx="6" fill="#161b22"/>
      <rect x="334" y="180" width="70" height="8" rx="3" fill="#3d444d" opacity="0.8"/>
      <rect x="334" y="196" width="96" height="6" rx="3" fill="#3d444d" opacity="0.5"/>
      <rect x="334" y="210" width="60" height="14" rx="7" fill="#238636" opacity="0.3"/>

      <rect x="452" y="72" width="116" height="20" rx="4" fill="#8957e5" opacity="0.15"/>
      <text x="510" y="86" textAnchor="middle" fontSize="10" fill="#a5d6ff">Done  4</text>
      <rect x="452" y="100" width="116" height="62" rx="6" fill="#161b22"/>
      <rect x="462" y="110" width="14" height="14" rx="3" fill="#238636" opacity="0.8"/>
      <text x="469" y="121" textAnchor="middle" fontSize="9" fill="white">✓</text>
      <rect x="484" y="114" width="72" height="8" rx="3" fill="#3d444d" opacity="0.5" style={{textDecoration:'line-through'}}/>
      <rect x="452" y="170" width="116" height="62" rx="6" fill="#161b22"/>
      <rect x="462" y="180" width="14" height="14" rx="3" fill="#238636" opacity="0.8"/>
      <text x="469" y="191" textAnchor="middle" fontSize="9" fill="white">✓</text>
      <rect x="484" y="184" width="60" height="8" rx="3" fill="#3d444d" opacity="0.5"/>
    </svg>
  );
}

function PortfolioThumb() {
  return (
    <svg viewBox="0 0 600 340" xmlns="http://www.w3.org/2000/svg" className={styles.thumb}>
      <rect width="600" height="340" fill="#0a0a08"/>
      {/* nav */}
      <rect width="600" height="40" fill="#0a0a08"/>
      <rect x="20" y="12" width="80" height="16" rx="4" fill="#c9a96e" opacity="0.6"/>
      <rect x="400" y="16" width="50" height="10" rx="5" fill="#8a8880" opacity="0.5"/>
      <rect x="460" y="16" width="50" height="10" rx="5" fill="#8a8880" opacity="0.5"/>
      <rect x="520" y="16" width="50" height="10" rx="5" fill="#8a8880" opacity="0.5"/>
      {/* hero bg text */}
      <text x="300" y="220" textAnchor="middle" fontSize="140" fontWeight="900" fill="none" stroke="rgba(232,213,163,0.05)" strokeWidth="1">FATTIMAH</text>
      {/* hero content */}
      <rect x="30" y="230" width="200" height="8" rx="3" fill="#c9a96e" opacity="0.4"/>
      <rect x="30" y="250" width="340" height="52" rx="2" fill="none"/>
      <text x="30" y="270" fontSize="42" fontWeight="900" fill="#e8d5a3" opacity="0.9">Building</text>
      <text x="30" y="318" fontSize="42" fontWeight="900" fontStyle="italic" fill="#e8d5a3" opacity="0.6">Beautiful</text>
      {/* scroll line */}
      <line x1="300" y1="310" x2="300" y2="336" stroke="#c9a96e" strokeWidth="1" opacity="0.4"/>
      <circle cx="300" cy="310" r="2" fill="#c9a96e" opacity="0.6"/>
    </svg>
  );
}

function ProjectThumb({ name }) {
  if (name === 'visCampus')   return <CampusThumb />;
  if (name === 'visFlavor')   return <FlavorThumb />;
  if (name === 'visCake')     return <CakeThumb />;
  if (name === 'visTask')     return <TaskThumb />;
  return <PortfolioThumb />;
}

function ProjectCard({ project, delay = 0 }) {
  const [ref, vis] = useReveal(0.1, delay);
  return (
    <a
      ref={ref}
      href={project.link}
      target={project.link.startsWith('http') ? '_blank' : '_self'}
      rel="noreferrer"
      className={`${styles.card} ${project.featured ? styles.featured : ''} ${vis ? styles.visible : ''}`}
    >
      <div className={`${styles.visual} ${styles[project.visual]}`}>
        <ProjectThumb name={project.visual} />
        <div className={styles.tagRow}>
          {project.tags.map(t => (
            <span key={t.label} className={`${styles.tag} ${styles[t.cls]}`}>{t.label}</span>
          ))}
        </div>
        <div className={styles.hoverOverlay}>
          <span className={styles.viewBtn}>View Project ↗</span>
        </div>
      </div>
      <div className={styles.body}>
        <div className={styles.num}>{project.num}</div>
        <h3 className={styles.name}>{project.name}</h3>
        <p className={styles.desc}>{project.desc}</p>
        <div className={styles.footer}>
          <div className={styles.tech}>
            {project.tech.map(t => <span key={t} className={styles.pill}>{t}</span>)}
          </div>
          <span className={styles.arrow}>↗</span>
        </div>
      </div>
    </a>
  );
}

export default function Projects() {
  const [titleRef, titleVis] = useReveal();
  return (
    <section id="work" className={styles.section}>
      <div className={styles.label}><span />Selected Work</div>
      <div ref={titleRef} className={`${styles.header} ${titleVis ? styles.visible : ''}`}>
        <h2 className={styles.title}>Recent <em>Projects</em></h2>
        <span className={styles.count}>05 Case Studies</span>
      </div>
      <div className={styles.grid}>
        {projects.map((p, i) => <ProjectCard key={p.name} project={p} delay={i * 100} />)}
      </div>
    </section>
  );
}
