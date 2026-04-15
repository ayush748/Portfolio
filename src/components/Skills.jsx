import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { skills } from '../data/resumeData';
import styles from './Skills.module.css';

function SkillBar({ name, level, color, index }) {
  const [width, setWidth] = useState(0);
  const ref = useRef();

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setTimeout(() => setWidth(level), index * 60); obs.disconnect(); }
    }, { threshold: 0.4 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [level, index]);

  return (
    <div ref={ref} className={styles.barItem}>
      <div className={styles.barInfo}>
        <span>{name}</span>
        <span style={{ color }}>{level}%</span>
      </div>
      <div className={styles.barTrack}>
        <div
          className={styles.barFill}
          style={{ width: `${width}%`, background: `linear-gradient(90deg, ${color}88, ${color})` }}
        />
      </div>
    </div>
  );
}

const PILL_COLORS = {
  'C++': { bg: 'rgba(74,144,217,0.12)', border: 'rgba(74,144,217,0.4)', color: '#4a90d9' },
  'JavaScript': { bg: 'rgba(247,223,30,0.1)', border: 'rgba(247,223,30,0.3)', color: '#f7df1e' },
  'TypeScript': { bg: 'rgba(90,176,247,0.12)', border: 'rgba(90,176,247,0.4)', color: '#5ab0f7' },
  'Python': { bg: 'rgba(75,139,190,0.12)', border: 'rgba(75,139,190,0.4)', color: '#4b8bbe' },
  'Java': { bg: 'rgba(240,74,65,0.1)', border: 'rgba(240,74,65,0.3)', color: '#f04a41' },
  'React.js': { bg: 'rgba(97,218,251,0.1)', border: 'rgba(97,218,251,0.3)', color: '#61dafb' },
  'Next.js': { bg: 'rgba(255,255,255,0.07)', border: 'rgba(255,255,255,0.15)', color: '#fff' },
  'Node.js': { bg: 'rgba(104,160,99,0.12)', border: 'rgba(104,160,99,0.3)', color: '#68a063' },
  'Express.js': { bg: 'rgba(255,255,255,0.06)', border: 'rgba(255,255,255,0.12)', color: '#aaa' },
  'Tailwind CSS': { bg: 'rgba(56,189,248,0.1)', border: 'rgba(56,189,248,0.3)', color: '#38bdf8' },
  'MongoDB': { bg: 'rgba(77,179,61,0.1)', border: 'rgba(77,179,61,0.3)', color: '#4db33d' },
  'MySQL': { bg: 'rgba(0,117,143,0.12)', border: 'rgba(0,117,143,0.3)', color: '#00758f' },
  'Git & GitHub': { bg: 'rgba(240,80,51,0.1)', border: 'rgba(240,80,51,0.3)', color: '#f05033' },
  'VS Code': { bg: 'rgba(0,122,204,0.1)', border: 'rgba(0,122,204,0.3)', color: '#007acc' },
  'DSA': { bg: 'rgba(124,90,245,0.12)', border: 'rgba(124,90,245,0.4)', color: '#7c5af5' },
  'OOP': { bg: 'rgba(255,61,143,0.1)', border: 'rgba(255,61,143,0.3)', color: '#ff3d8f' },
  'Problem Solving': { bg: 'rgba(0,255,136,0.08)', border: 'rgba(0,255,136,0.25)', color: '#00ff88' },
  'System Design': { bg: 'rgba(255,184,0,0.1)', border: 'rgba(255,184,0,0.3)', color: '#ffb800' },
};

function getPillStyle(name) {
  return PILL_COLORS[name] || { bg: 'rgba(255,255,255,0.06)', border: 'rgba(255,255,255,0.12)', color: '#aaa' };
}

export default function Skills() {
  const [active, setActive] = useState('Programming Languages');
  const categories = Object.keys(skills);

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <motion.span className="section-tag" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            Tech Stack
          </motion.span>
          <motion.h2 className="section-title" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            Tools I Work With
          </motion.h2>
        </div>

        <div className={styles.layout}>
          <motion.div className={styles.tabs} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            {categories.map(cat => (
              <motion.button
                key={cat}
                className={`${styles.tab} ${active === cat ? styles.tabActive : ''}`}
                onClick={() => setActive(cat)}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.97 }}
              >
                {cat}
              </motion.button>
            ))}
          </motion.div>

          <div className={styles.right}>
            <motion.div
              className={styles.pills}
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {skills[active].map((s, i) => {
                const ps = getPillStyle(s.name);
                return (
                  <motion.span
                    key={s.name}
                    className="skill-pill"
                    style={{ background: ps.bg, borderColor: ps.border, color: ps.color }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ scale: 1.08, y: -3 }}
                  >
                    {s.name}
                  </motion.span>
                );
              })}
            </motion.div>

            <div className={styles.bars}>
              {skills[active].map((s, i) => (
                <SkillBar key={`${active}-${s.name}`} {...s} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
