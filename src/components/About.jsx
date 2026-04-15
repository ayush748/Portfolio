import { motion } from 'framer-motion';
import { ExternalLink, BookOpen, Briefcase, GraduationCap } from 'lucide-react';
import GithubIcon from './icons/GithubIcon';
import { personal, education, training } from '../data/resumeData';
import styles from './About.module.css';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <motion.span className="section-tag" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            About Me
          </motion.span>
          <motion.h2 className="section-title" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            The Developer Behind the Code
          </motion.h2>
        </div>

        <div className={styles.grid}>
          {/* BIO */}
          <motion.div
            className={styles.bio}
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={stagger}
          >
            <motion.p variants={fadeUp} className={styles.para}>
              I'm <strong>Ayush Tiwari</strong>, a B.E. Computer Science student at Chandigarh University (CGPA: 8.1) with a deep passion for full-stack development and competitive programming.
            </motion.p>
            <motion.p variants={fadeUp} className={styles.para}>
              My stack spans <strong>TypeScript, React, Next.js, Node.js</strong> on the frontend/backend, with system-level skills in <strong>C++ and Java</strong>. I've solved <strong>1000+ DSA problems</strong> across LeetCode, CodeChef, and Codeforces.
            </motion.p>
            <motion.p variants={fadeUp} className={styles.para}>
              {personal.summary}
            </motion.p>
            <motion.div variants={fadeUp} className={styles.links}>
              {[
                { icon: <GithubIcon size={16}/>, label: 'github.com/ayush748', url: personal.github },
                { icon: <BookOpen size={16}/>, label: personal.email, url: `mailto:${personal.email}` },
              ].map((l, i) => (
                <motion.a key={i} href={l.url} target="_blank" rel="noopener noreferrer"
                  className={styles.link} whileHover={{ x: 4, color: '#00d4ff' }}>
                  {l.icon} {l.label}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* EDUCATION + TRAINING */}
          <div className={styles.right}>
            {/* Education */}
            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <h3 className={styles.subTitle}><GraduationCap size={18}/> Education</h3>
              <div className={styles.timeline}>
                {education.map((edu, i) => (
                  <motion.div key={i} className={styles.timelineItem}
                    initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                    whileHover={{ x: 4 }}
                  >
                    <div className={styles.timelineDot}>{edu.icon}</div>
                    <div className={styles.timelineContent}>
                      <div className={styles.tlTitle}>{edu.institution}</div>
                      <div className={styles.tlDegree}>{edu.degree}</div>
                      <div className={styles.tlMeta}>
                        <span className={styles.tlScore}>{edu.score}</span>
                        <span className={styles.tlPeriod}>{edu.period}</span>
                      </div>
                      <div className={styles.tlLocation}>📍 {edu.location}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Training */}
            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}>
              <h3 className={styles.subTitle}><Briefcase size={18}/> Training</h3>
              {training.map((t, i) => (
                <div key={i} className={`glass-card ${styles.trainingCard}`}>
                  <div className={styles.trainingTop}>
                    <strong>{t.title}</strong>
                    <span className={styles.trainingPeriod}>{t.period}</span>
                  </div>
                  <div className={styles.trainingOrg}>{t.org} · {t.location}</div>
                  <ul className={styles.trainingPoints}>
                    {t.points.map((p, j) => (
                      <li key={j}>{p}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
