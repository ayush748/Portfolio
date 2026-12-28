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
      </div>
    </section>
  );
}
