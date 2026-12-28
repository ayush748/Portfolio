<<<<<<< HEAD
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, ArrowUpRight } from 'lucide-react';
import { engineeringInterests, experience, personal } from '../data/resumeData';
import GitHistory from './GitHistory';
import styles from './About.module.css';

const TABS = [
  { id: 'profile', label: 'PROFILE.SPEC' },
  { id: 'interests', label: 'INTERESTS.MAP' },
  { id: 'experience', label: 'EXPERIENCE.LOG' },
];

export default function About() {
  const [activeTab, setActiveTab] = useState('profile');
  const [activeInterest, setActiveInterest] = useState(engineeringInterests[0].id);

  const selectedInterest =
    engineeringInterests.find((i) => i.id === activeInterest) || engineeringInterests[0];

  return (
    <section
      id="about"
      className="os-section"
      data-xray="About.jsx // profile console + verified git history"
    >
      <div className="os-container">
        <div className="section-meta">
          <span className="section-index">01 // DEVELOPER PROFILE</span>
          <span>IDENTITY &amp; EXPERIENCE LOG</span>
        </div>

        <div className={styles.layout}>
          <div className={styles.leftCol}>
            <h2 className="section-heading">
              Engineer by discipline.
              <br />
              <span style={{ color: 'var(--text-secondary)' }}>Builder by default.</span>
            </h2>
            <p className="section-lead">
              Computer Science undergraduate focused on backend systems, full-stack execution,
              and algorithmic problem solving.
            </p>

            <div className={styles.tabList} role="tablist" aria-label="Developer profile views">
              {TABS.map((tab, idx) => (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`${styles.tabBtn} ${activeTab === tab.id ? styles.tabActive : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <span className={styles.tabIdx}>0{idx + 1}</span>
                  <span>{tab.label}</span>
                  <ArrowUpRight size={13} className={styles.tabArrow} />
                </button>
              ))}
            </div>
          </div>

          <div className={styles.console}>
            <div className={styles.consoleBar}>
              <span className={styles.consolePath}>
                <Terminal size={12} />
                /home/ayush/{activeTab}.spec
              </span>
              <span className={styles.consoleMode}>READ-ONLY</span>
            </div>

            <div className={styles.consoleBody}>
              <AnimatePresence mode="wait">
                {activeTab === 'profile' && (
                  <motion.div
                    key="profile"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className={styles.specView}
                  >
                    <div className={styles.kvGrid}>
                      <div className={styles.kv}>
                        <span className={styles.k}>USER</span>
                        <span className={styles.v}>{personal.name}</span>
                      </div>
                      <div className={styles.kv}>
                        <span className={styles.k}>INSTITUTION</span>
                        <span className={styles.v}>Chandigarh University</span>
                      </div>
                      <div className={styles.kv}>
                        <span className={styles.k}>PROGRAM</span>
                        <span className={styles.v}>B.E. Computer Science (2023–2027)</span>
                      </div>
                      <div className={styles.kv}>
                        <span className={styles.k}>CGPA</span>
                        <span className={`${styles.v} accent-lime`}>{personal.cgpa}</span>
                      </div>
                      <div className={styles.kv}>
                        <span className={styles.k}>ROLE</span>
                        <span className={styles.v}>Software Developer Intern</span>
                      </div>
                      <div className={styles.kv}>
                        <span className={styles.k}>LOCATION</span>
                        <span className={styles.v}>{personal.location}</span>
                      </div>
                    </div>

                    <div className={styles.bioBlock}>
                      <span className={styles.comment}>// system_summary</span>
                      <p>{personal.summary}</p>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'interests' && (
                  <motion.div
                    key="interests"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className={styles.interestsView}
                  >
                    <div className={styles.interestNodes}>
                      {engineeringInterests.map((item) => (
                        <button
                          key={item.id}
                          className={`${styles.interestNode} ${
                            activeInterest === item.id ? styles.interestActive : ''
                          }`}
                          onClick={() => setActiveInterest(item.id)}
                        >
                          <span className={styles.nodeTag}>{item.tag}</span>
                          <span>{item.label}</span>
                        </button>
                      ))}
                    </div>

                    <div className={styles.interestDetail}>
                      <span className={styles.detailTag}>{selectedInterest.tag} // SELECTED</span>
                      <h3>{selectedInterest.label}</h3>
                      <p>{selectedInterest.desc}</p>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'experience' && (
                  <motion.div
                    key="experience"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className={styles.expView}
                  >
                    {experience.map((exp) => (
                      <div key={exp.company} className={styles.expEntry}>
                        <div className={styles.expHeader}>
                          <div>
                            <span className={styles.expTag}>{exp.tag}</span>
                            <h3 className={styles.expRole}>{exp.role}</h3>
                            <p className={styles.expCompany}>{exp.company}</p>
                          </div>
                          <span className={styles.expBadge}>{exp.type}</span>
                        </div>

                        <ul className={styles.expLog}>
                          {exp.responsibilities.map((item, i) => (
                            <li key={item}>
                              <span className={styles.logIdx}>[0{i + 1}]</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className={styles.expStack}>
                          {exp.stack.map((tech) => (
                            <span key={tech} className={styles.stackChip}>
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <motion.div
          className={styles.timelineStrip}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <div className={styles.stripHeader}>
            <span className="accent-lime">● EXPERIENCE.LOG</span>
            <span>MALLOC IT SERVICES — SOFTWARE DEVELOPER INTERN</span>
          </div>
          <div className={styles.stripCols}>
            {experience[0].responsibilities.map((r, idx) => (
              <div key={r} className={styles.stripCell}>
                <span className={styles.cellNum}>COMMIT 0{idx + 1}</span>
                <p>{r}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <GitHistory />
=======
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
>>>>>>> 6fee0f44cbd8057e8fa735cf4e46d8db5fb681ae
      </div>
    </section>
  );
}
