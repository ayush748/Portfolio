import { ArrowUpRight, FileText, Mail, X } from 'lucide-react';
import GithubIcon from './icons/GithubIcon';
import LinkedinIcon from './icons/LinkedinIcon';
import {
  personal,
  experience,
  projects,
  research,
  skillCategories,
  achievements,
} from '../data/resumeData';
import styles from './RecruiterMode.module.css';

export default function RecruiterMode({ open, onClose, onOpenResume }) {
  if (!open) return null;

  const topProjects = projects.slice(0, 3);

  return (
    <div
      className={`${styles.overlay} no-print`}
      role="dialog"
      aria-modal="true"
      aria-label="30-Second Recruiter Mode"
    >
      <div className={styles.sheet}>
        <div className={styles.topRow}>
          <span className={styles.modeTag}>30-SECOND RECRUITER MODE · ZERO ANIMATION</span>
          <button
            type="button"
            className={styles.exitBtn}
            onClick={onClose}
            aria-label="Exit Recruiter Mode"
          >
            <X size={14} />
            <span>Exit (R / Esc)</span>
          </button>
        </div>

        <header className={styles.header}>
          <div>
            <h1>{personal.name}</h1>
            <p className={styles.subtitle}>
              {personal.roles.join(' · ')} — {personal.location}
            </p>
            <p className={styles.degree}>{personal.degreeLine} · CGPA {personal.cgpa}</p>
          </div>

          <div className={styles.actions}>
            <button type="button" className="btn-lime" onClick={onOpenResume}>
              <FileText size={14} />
              Resume
            </button>
            <a href={`mailto:${personal.email}`} className="btn-wire">
              <Mail size={14} />
              Email
            </a>
            <a href={personal.github} target="_blank" rel="noopener noreferrer" className={styles.iconLink} aria-label="GitHub">
              <GithubIcon size={15} />
            </a>
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className={styles.iconLink} aria-label="LinkedIn">
              <LinkedinIcon size={15} />
            </a>
          </div>
        </header>

        <div className={styles.grid}>
          {/* Column 1: Experience & Research */}
          <div className={styles.col}>
            <section className={styles.block}>
              <h2>Experience</h2>
              {experience.map((exp) => (
                <div key={exp.company} className={styles.entry}>
                  <strong>{exp.role} — {exp.company}</strong>
                  <ul>
                    {exp.responsibilities.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            <section className={styles.block}>
              <h2>Research Publication</h2>
              <div className={styles.entry}>
                <strong>{research.title}</strong>
                <p>
                  {research.role} · {research.conference}, {research.series} · {research.backbone} on{' '}
                  {research.dataset} · Reported accuracy <strong>{research.accuracy}</strong>, F1-score{' '}
                  <strong>{research.f1Score}</strong>.
                </p>
              </div>
            </section>

            <section className={styles.block}>
              <h2>Key Metrics</h2>
              <div className={styles.metricLine}>
                <span>1,242+ Questions Solved</span>
                <span>LeetCode Knight 1,674 (Max 1,682)</span>
                <span>Codeforces Pupil 1,258 (Max 1,278)</span>
                <span>CodeChef 1,580 (Max 1,660)</span>
                <span>88 Contests · 930 Active Days</span>
                <span>Super Elite Kargil Batch ×3</span>
              </div>
            </section>
          </div>

          {/* Column 2: Top 3 Projects */}
          <div className={styles.col}>
            <section className={styles.block}>
              <h2>Top 3 Projects</h2>
              <div className={styles.projectList}>
                {topProjects.map((p) => (
                  <div key={p.id} className={styles.projectItem}>
                    <div className={styles.projectHead}>
                      <strong>{p.title}</strong>
                      {p.live && (
                        <a href={p.live} target="_blank" rel="noopener noreferrer" className={styles.liveLink}>
                          Live <ArrowUpRight size={12} />
                        </a>
                      )}
                    </div>
                    <p>{p.description}</p>
                    <div className={styles.stackLine}>{p.tech.join(' · ')}</div>
                  </div>
                ))}
              </div>
            </section>

            <section className={styles.block}>
              <h2>Core Skills</h2>
              <div className={styles.skillsDense}>
                {skillCategories.slice(0, 6).map((cat) => (
                  <div key={cat.id}>
                    <span className={styles.skillCat}>{cat.title}:</span>{' '}
                    <span>{cat.skills.join(', ')}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        <footer className={styles.footer}>
          <span>{personal.email} · {personal.phone}</span>
          <span>
            <a href={achievements.profiles[0].url} target="_blank" rel="noopener noreferrer">LeetCode</a>
            {' · '}
            <a href={personal.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            {' · '}
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </span>
        </footer>
      </div>
    </div>
  );
}
