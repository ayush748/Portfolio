import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
      </div>
    </section>
  );
}
