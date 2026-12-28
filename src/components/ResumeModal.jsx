import { AnimatePresence, motion } from 'framer-motion';
import { Printer, X } from 'lucide-react';
import {
  personal,
  experience,
  skillCategories,
  projects,
  research,
  education,
  certifications,
  achievements,
} from '../data/resumeData';
import styles from './ResumeModal.module.css';

export default function ResumeModal({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={`${styles.overlay} resume-print-root`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
        >
          <motion.div
            className={styles.wrapper}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`${styles.toolbar} no-print`}>
              <span className={styles.toolbarLabel}>AYUSH_TIWARI_RESUME.PDF</span>
              <div className={styles.toolbarActions}>
                <button className="btn-lime" style={{ padding: '7px 14px', fontSize: '0.7rem' }} onClick={() => window.print()}>
                  <Printer size={13} />
                  Print / Save PDF
                </button>
                <button className={styles.closeBtn} onClick={onClose} aria-label="Close resume">
                  <X size={16} />
                </button>
              </div>
            </div>

            <article className={styles.sheet}>
              <header className={styles.header}>
                <div>
                  <h1>{personal.name}</h1>
                  <p className={styles.roles}>{personal.roles.join(' · ')}</p>
                </div>
                <div className={styles.contactMeta}>
                  <div>{personal.location}</div>
                  <div>{personal.email} · {personal.phone}</div>
                  <div>github.com/ayush748 · linkedin.com/in/ayushtiwariknp</div>
                </div>
              </header>

              <section className={styles.sec}>
                <h2>Summary</h2>
                <p>{personal.summary}</p>
              </section>

              <section className={styles.sec}>
                <h2>Experience</h2>
                {experience.map((exp) => (
                  <div key={exp.company} className={styles.block}>
                    <div className={styles.rowBetween}>
                      <strong>{exp.role} — {exp.company}</strong>
                      <span>{exp.type}</span>
                    </div>
                    <ul>
                      {exp.responsibilities.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>

              <section className={styles.sec}>
                <h2>Selected Engineering Projects</h2>
                {projects.slice(0, 5).map((p) => (
                  <div key={p.id} className={styles.block}>
                    <div className={styles.rowBetween}>
                      <strong>{p.title}</strong>
                      <span className={styles.techInline}>{p.tech.join(', ')}</span>
                    </div>
                    <p>{p.description}</p>
                  </div>
                ))}
              </section>

              <section className={styles.sec}>
                <h2>Research Publication</h2>
                <div className={styles.block}>
                  <strong>{research.title}</strong>
                  <p>
                    {research.role} · {research.conference}, {research.series} · {research.backbone} on{' '}
                    {research.dataset} · Reported accuracy: {research.accuracy}, F1-score: {research.f1Score}.
                  </p>
                </div>
              </section>

              <section className={styles.sec}>
                <h2>Technical Skills</h2>
                <div className={styles.skillsGrid}>
                  {skillCategories.map((cat) => (
                    <div key={cat.id}>
                      <strong>{cat.title}: </strong>
                      <span>{cat.skills.join(', ')}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className={styles.sec}>
                <h2>Achievements</h2>
                <ul>
                  <li>1,242+ questions solved · 88 contests attended · 930 active days · 197-day max streak · 15 awards.</li>
                  <li>LeetCode: 1,674 (Max 1,682, Knight) · CodeChef: 1,580 (Max 1,660) · Codeforces: 1,258 (Max 1,278, Pupil).</li>
                  <li>{achievements.recognition[0].title} — {achievements.recognition[0].org} ({achievements.recognition[0].detail})</li>
                </ul>
              </section>

              <section className={styles.sec}>
                <h2>Education & Certifications</h2>
                <div className={styles.eduList}>
                  {education.map((e) => (
                    <div key={e.credential} className={styles.rowBetween}>
                      <span><strong>{e.institution}</strong> — {e.credential}</span>
                      <span>{e.score}{e.period !== 'Completed' ? ` · ${e.period}` : ''}</span>
                    </div>
                  ))}
                  <div className={styles.rowBetween}>
                    <span><strong>Certifications</strong> — {certifications.map((c) => `${c.name} (${c.issuer})`).join(' · ')}</span>
                  </div>
                </div>
              </section>
            </article>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
