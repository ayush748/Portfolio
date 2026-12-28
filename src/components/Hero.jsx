import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, FileText, MapPin, GraduationCap } from 'lucide-react';
import GithubIcon from './icons/GithubIcon';
import LinkedinIcon from './icons/LinkedinIcon';
import MagneticButton from './MagneticButton';
import HeroTerminal from './HeroTerminal';
import RequestSimulator from './RequestSimulator';
import { personal } from '../data/resumeData';
import styles from './Hero.module.css';

const HeroCore = lazy(() => import('./three/HeroCore'));

export default function Hero({ onOpenResume }) {
  const pointerRef = useRef({ x: 0, y: 0 });
  const [roleIdx, setRoleIdx] = useState(0);
  const [pulseHeadline, setPulseHeadline] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIdx((i) => (i + 1) % personal.roles.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  const handlePointerMove = (e) => {
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = (e.clientY / window.innerHeight) * 2 - 1;
    pointerRef.current = { x, y };
  };

  return (
    <section
      id="overview"
      className={styles.hero}
      onMouseMove={handlePointerMove}
      data-xray="Hero.jsx // Send-a-Request gateway + 3D HeroCore"
    >
      <div className={styles.glowLime} aria-hidden="true" />
      <div className={styles.glowBlue} aria-hidden="true" />

      <div className={`os-container ${styles.inner}`}>
        <motion.div
          className={styles.telemetry}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
        >
          <div className={styles.envBadge}>
            <span className={styles.envDot} />
            <span>SYS.ENV // {personal.osName} {personal.version}</span>
          </div>
          <div className={styles.metaItems}>
            <span className={styles.metaItem}>
              <MapPin size={12} />
              {personal.location}
            </span>
            <span className={styles.metaSep}>/</span>
            <span className={styles.metaItem}>
              <GraduationCap size={12} />
              {personal.degreeLine}
            </span>
          </div>
        </motion.div>

        <div className={styles.grid}>
          <div className={styles.leftCol}>
            <motion.div
              className={styles.identityLine}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
            >
              <span className={styles.nameTag}>AYUSH TIWARI</span>
              <span className={styles.roleSeparator}>—</span>
              <span className={styles.roleDynamic}>{personal.roles[roleIdx]}</span>
            </motion.div>

            <motion.h1
              className={styles.headline}
              initial={{ opacity: 0, y: 20 }}
              animate={pulseHeadline ? { opacity: [0.45, 1], y: [8, 0] } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <span>Building systems.</span>
              <span className={styles.headlineDim}>Solving problems.</span>
              <span>
                Engineering <em className={styles.headlineAccent}>what&apos;s next.</em>
              </span>
            </motion.h1>

            <motion.p
              className={styles.subCopy}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
            >
              Computer Science undergraduate engineering microservices, full-stack platforms,
              real-time developer tools, and explainable deep learning systems.
            </motion.p>

            <motion.div
              className={styles.actions}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.4 }}
            >
              <MagneticButton
                className="btn-lime"
                onClick={() =>
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
              >
                Explore Projects
                <ArrowDownRight size={15} />
              </MagneticButton>

              <MagneticButton className="btn-wire" onClick={onOpenResume}>
                <FileText size={14} />
                Resume
              </MagneticButton>

              <div className={styles.socialIcons}>
                <MagneticButton
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.iconBtn}
                  ariaLabel="GitHub Profile"
                >
                  <GithubIcon size={16} />
                </MagneticButton>
                <MagneticButton
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.iconBtn}
                  ariaLabel="LinkedIn Profile"
                >
                  <LinkedinIcon size={16} />
                </MagneticButton>
              </div>
            </motion.div>
          </div>

          <motion.div
            className={styles.rightCol}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            <div className={styles.canvasFrame}>
              <div className={styles.frameCornerTL} />
              <div className={styles.frameCornerTR} />
              <div className={styles.frameCornerBL} />
              <div className={styles.frameCornerBR} />
              <span className={styles.canvasLabel}>CORE.OBJ // THREE.JS</span>
              <span className={styles.canvasCoords}>30.7046° N, 76.7179° E</span>
              <Suspense
                fallback={
                  <div className={styles.canvasFallback}>
                    <span>INITIALIZING VIEWPORT...</span>
                  </div>
                }
              >
                <HeroCore pointerRef={pointerRef} />
              </Suspense>
            </div>

            <RequestSimulator
              onAssembled={() => {
                setPulseHeadline(false);
                requestAnimationFrame(() => setPulseHeadline(true));
              }}
            />

            <HeroTerminal onOpenResume={onOpenResume} />
          </motion.div>
        </div>

        <motion.div
          className={styles.bottomStrip}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.55 }}
        >
          <div className={styles.stripItem}>
            <span className={styles.stripKey}>EXP</span>
            <span className={styles.stripVal}>Malloc IT Services · SWE Intern</span>
          </div>
          <div className={styles.stripItem}>
            <span className={styles.stripKey}>CGPA</span>
            <span className={styles.stripVal}>{personal.cgpa} / 10.0</span>
          </div>
          <div className={styles.stripItem}>
            <span className={styles.stripKey}>DSA</span>
            <span className={styles.stripVal}>1,242+ Solved · 88 Contests</span>
          </div>
          <div className={styles.stripItem}>
            <span className={styles.stripKey}>PAPER</span>
            <span className={styles.stripVal}>ICI3T 2026 Co-author</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
