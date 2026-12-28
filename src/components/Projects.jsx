import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
<<<<<<< HEAD
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import GithubIcon from './icons/GithubIcon';
import { projects } from '../data/resumeData';
import { EventDrivenDiagram, StudyNotionDiagram, MicroservicesDiagram, CompilerDiagram } from './ProjectDiagrams';
import { BreakSystemDemo, IdempotencyDemo } from './SystemSimulators';
import styles from './Projects.module.css';

export default function Projects({ onRouteChange }) {
  const flagships = projects.filter((p) => p.tier === 'flagship');
  const others = projects.filter((p) => p.tier !== 'flagship');
  const [selectedId, setSelectedId] = useState(others[0].id);

  const selectedProject = others.find((p) => p.id === selectedId) || others[0];

  return (
    <section
      id="projects"
      className="os-section"
      data-xray="Projects.jsx // flagship architectures + interactive simulators"
    >
      <div className="os-container">
        <div className="section-meta">
          <span className="section-index">03 // FEATURED ENGINEERING</span>
          <span>SYSTEMS, PLATFORMS &amp; ARCHITECTURE</span>
        </div>

        <h2 className="section-heading">Selected Systems</h2>
        <p className="section-lead" style={{ marginBottom: '56px' }}>
          Production-minded backend services, real-time collaborative tools, and full-stack
          platforms presented with architectural context rather than generic cards.
        </p>

        <div className={styles.flagshipStack}>
          {flagships.map((proj, idx) => (
            <motion.article
              key={proj.id}
              className={`${styles.flagship} ${idx % 2 === 1 ? styles.flagshipReverse : ''}`}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55 }}
              onMouseEnter={() => onRouteChange?.(proj.route)}
            >
              <div className={styles.flagshipContent}>
                <div className={styles.projTop}>
                  <span className={styles.projIdx}>PROJECT // {proj.index}</span>
                  <span className={styles.flagBadge}>FLAGSHIP</span>
                  {proj.live && <span className={styles.liveTag}>● LIVE DEPLOYMENT</span>}
                </div>

                <h3 className={styles.flagshipTitle}>{proj.title}</h3>
                <p className={styles.projCat}>{proj.category}</p>
                <div className={styles.sectionMiniLabel}>PROBLEM</div>
                <p className={styles.projDesc}>{proj.problem}</p>

                <div className={styles.sectionMiniLabel}>KEY IMPLEMENTATION</div>
                <ul className={styles.highlightList}>
                  {proj.highlights.map((h) => (
                    <li key={h}>
                      <span className="accent-lime">›</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className={styles.sectionMiniLabel}>ENGINEERING CHALLENGE</div>
                <p className={styles.challengeText}>{proj.challenges[0]}</p>

                <div className={styles.techRow}>
                  {proj.tech.map((t) => (
                    <span key={t} className={styles.techTag}>
                      {t}
                    </span>
                  ))}
                </div>

                <div className={styles.linksRow}>
                  {proj.live && (
                    <a
                      href={proj.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-lime"
                    >
                      Live Demo
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                  {proj.github ? (
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-wire"
                    >
                      <GithubIcon size={14} />
                      Source
                    </a>
                  ) : (
                    <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                      {proj.githubNote}
                    </span>
                  )}
                </div>
              </div>

              <div className={styles.diagramPane}>
                <div className={styles.diagramFrame}>
                  {proj.diagram === 'event-driven' ? (
                    <EventDrivenDiagram />
                  ) : proj.diagram === 'studynotion' ? (
                    <StudyNotionDiagram />
                  ) : proj.diagram === 'microservices' ? (
                    <MicroservicesDiagram />
                  ) : (
                    <CompilerDiagram />
                  )}
                </div>
                <div className={styles.diagramCaption}>
                  <span>SYSTEM TOPOLOGY // {proj.shortTitle.toUpperCase()}</span>
                  <span className="accent-lime">VERIFIED SPEC</span>
                </div>
                {proj.id === 'microservices-ecommerce' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '12px', borderTop: '1px solid var(--border)' }}>
                    <BreakSystemDemo />
                    <IdempotencyDemo />
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        <div className={styles.indexHeader}>
          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--lime)', letterSpacing: '0.12em' }}>
            ADDITIONAL SYSTEMS // 04 — 07
          </span>
          <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
            SELECT A ROW TO INSPECT
          </span>
        </div>

        <div className={styles.splitIndex}>
          <div className={styles.indexList} role="tablist" aria-label="Additional projects">
            {others.map((proj) => {
              const isSelected = proj.id === selectedId;
              return (
                <button
                  key={proj.id}
                  role="tab"
                  aria-selected={isSelected}
                  className={`${styles.indexRow} ${isSelected ? styles.indexRowActive : ''}`}
                  onClick={() => {
                    setSelectedId(proj.id);
                    onRouteChange?.(proj.route);
                  }}
                  onMouseEnter={() => {
                    setSelectedId(proj.id);
                    onRouteChange?.(proj.route);
                  }}
                >
                  <span className={styles.rowNum}>{proj.index}</span>
                  <div className={styles.rowText}>
                    <span className={styles.rowTitle}>{proj.shortTitle}</span>
                    <span className={styles.rowCat}>{proj.category}</span>
                  </div>
                  <ChevronRight size={15} className={styles.rowArrow} />
                </button>
              );
            })}
          </div>

          <div className={styles.previewPane}>
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedProject.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className={styles.previewInner}
              >
                <div className={styles.projTop}>
                  <span className={styles.projIdx}>PROJECT // {selectedProject.index}</span>
                  {selectedProject.live && <span className={styles.liveTag}>● LIVE</span>}
                </div>

                <h3 className={styles.previewTitle}>{selectedProject.title}</h3>
                <p className={styles.projDesc}>{selectedProject.description}</p>

                <ul className={styles.highlightList}>
                  {selectedProject.highlights.map((h) => (
                    <li key={h}>
                      <span className="accent-lime">›</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className={styles.techRow}>
                  {selectedProject.tech.map((t) => (
                    <span key={t} className={styles.techTag}>
                      {t}
                    </span>
                  ))}
                </div>

                <div className={styles.linksRow}>
                  {selectedProject.live && (
                    <a
                      href={selectedProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-lime"
                    >
                      Live Demo
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                  {selectedProject.github ? (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-wire"
                    >
                      <GithubIcon size={14} />
                      GitHub
                    </a>
                  ) : (
                    <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                      {selectedProject.githubNote}
                    </span>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
=======
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import GithubIcon from './icons/GithubIcon';
import { projects } from '../data/resumeData';
import styles from './Projects.module.css';

const FILTERS = ['All', 'Featured', 'Live', 'Built'];

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className={`${styles.card} ${project.featured ? styles.featured : ''}`}
      style={{ '--accent': project.color }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -8, rotateX: -2 }}
    >
      {/* Glow on hover */}
      <motion.div
        className={styles.cardGlow}
        style={{ background: `radial-gradient(circle at 50% 0%, ${project.color}22, transparent 70%)` }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />

      <div className={styles.cardTop}>
        <motion.span
          className={styles.icon}
          animate={{ rotate: hovered ? [0, -10, 10, 0] : 0 }}
          transition={{ duration: 0.4 }}
        >
          {project.icon}
        </motion.span>
        <div className={styles.links}>
          {project.live && (
            <motion.a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.linkBtn}
              title="Live Demo"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
            >
              <ArrowUpRight size={14} />
            </motion.a>
          )}
          {project.github && (
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.linkBtn}
              title="GitHub"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
            >
              <GithubIcon size={14} />
            </motion.a>
          )}
        </div>
      </div>

      <div className={styles.cardBody}>
        <div className={styles.meta}>
          {project.featured && <span className={styles.featBadge}>Featured ⭐</span>}
          {project.live && <span className={styles.liveBadge}>🟢 Live</span>}
          {!project.live && <span className={styles.builtBadge}>🔵 Built</span>}
        </div>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.desc}>{project.description}</p>
        <div className={styles.tags}>
          {project.tech.map(t => (
            <span key={t} className={styles.tag} style={{ borderColor: `${project.color}44`, color: `${project.color}cc` }}>
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className={styles.cardFooter}>
        <span className={styles.period}>{project.period}</span>
        <motion.div
          className={styles.viewBar}
          animate={{ scaleX: hovered ? 1 : 0 }}
          style={{ background: `linear-gradient(90deg, ${project.color}, transparent)` }}
        />
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const filtered = projects.filter(p => {
    if (filter === 'All') return true;
    if (filter === 'Featured') return p.featured;
    if (filter === 'Live') return !!p.live;
    if (filter === 'Built') return !p.live;
    return true;
  });

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <motion.span className="section-tag" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            Portfolio
          </motion.span>
          <motion.h2 className="section-title" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            Featured Projects
          </motion.h2>
          <motion.p className="section-sub" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            Real-world applications built with modern stacks
          </motion.p>
        </div>

        {/* Filter tabs */}
        <motion.div
          className={styles.filters}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {FILTERS.map(f => (
            <motion.button
              key={f}
              className={`${styles.filterBtn} ${filter === f ? styles.filterActive : ''}`}
              onClick={() => setFilter(f)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              {f}
              {filter === f && <motion.div className={styles.filterPill} layoutId="filterPill" />}
            </motion.button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div className={styles.grid} layout>
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.div className={styles.cta} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <motion.a
            href="https://github.com/ayush748?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            whileHover={{ scale: 1.04, y: -3 }}
            whileTap={{ scale: 0.96 }}
          >
            View All 41 Repositories <ExternalLink size={15} />
          </motion.a>
        </motion.div>
>>>>>>> 6fee0f44cbd8057e8fa735cf4e46d8db5fb681ae
      </div>
    </section>
  );
}
