import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { skillCategories, skillToProjects, projects, research } from '../data/resumeData';
import styles from './Engineering.module.css';

export default function Engineering() {
  const [selected, setSelected] = useState(null);

  const matchedIds = selected ? skillToProjects[selected] || [] : [];

  const getProjectLabel = (id) => {
    if (id === research.id) return { title: 'Research: Apple Rust Disease (XAI)', target: 'research' };
    const found = projects.find((p) => p.id === id);
    return found ? { title: found.shortTitle, target: 'projects' } : null;
  };

  return (
    <section
      id="engineering"
      className="os-section"
      data-xray="Engineering.jsx // skill-to-project architecture map"
    >
      <div className="os-container">
        <div className="section-meta">
          <span className="section-index">02 // ENGINEERING STACK</span>
          <span>CONNECTED ARCHITECTURE MAP</span>
        </div>

        <div className={styles.headerRow}>
          <div>
            <h2 className="section-heading">Technical Architecture</h2>
            <p className="section-lead">
              Select a skill to trace the projects or research verified to use it. Skills without
              a linked repository in this portfolio are shown honestly without invented mappings.
            </p>
          </div>
          <div className={styles.inspector}>
            <span className={styles.inspectorLabel}>SELECTED SKILL</span>
            <span className={styles.inspectorValue}>
              {selected || 'Click any skill node'}
            </span>
            {selected && (
              <div className={styles.matchList}>
                {matchedIds.length > 0 ? (
                  matchedIds.map((id) => {
                    const info = getProjectLabel(id);
                    if (!info) return null;
                    return (
                      <button
                        key={id}
                        type="button"
                        className={styles.matchBtn}
                        onClick={() =>
                          document
                            .getElementById(info.target)
                            ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                        }
                      >
                        <span>{info.title}</span>
                        <ArrowUpRight size={11} />
                      </button>
                    );
                  })
                ) : (
                  <span className={styles.noMatch}>No linked project repo listed yet</span>
                )}
              </div>
            )}
          </div>
        </div>

        <div className={styles.layers}>
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              className={styles.layer}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
            >
              <div className={styles.layerMeta}>
                <span className={`${styles.layerCode} ${styles[`accent_${cat.accent}`]}`}>
                  {cat.code}
                </span>
                <h3 className={styles.layerTitle}>{cat.title}</h3>
              </div>

              <div className={styles.nodeGrid}>
                {cat.skills.map((skill) => {
                  const isActive = selected === skill;
                  const hasLinks = (skillToProjects[skill] || []).length > 0;
                  return (
                    <button
                      key={skill}
                      type="button"
                      className={`${styles.node} ${isActive ? styles.nodeSelf : ''} ${
                        selected && !isActive ? styles.nodeDimmed : ''
                      }`}
                      onClick={() => setSelected((curr) => (curr === skill ? null : skill))}
                      aria-pressed={isActive}
                    >
                      <span
                        className={styles.nodeDot}
                        style={hasLinks ? { background: 'var(--lime)' } : undefined}
                      />
                      <span>{skill}</span>
                      {hasLinks && (
                        <span className={styles.linkCount}>
                          {(skillToProjects[skill] || []).length}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
