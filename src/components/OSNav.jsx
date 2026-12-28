import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Terminal,
  User,
  Cpu,
  Layers,
  FlaskConical,
  Trophy,
  Mail,
  Command,
  FileText,
  Scan,
  Zap,
} from 'lucide-react';
import { navSections, personal } from '../data/resumeData';
import styles from './OSNav.module.css';

const ICON_MAP = {
  overview: Terminal,
  about: User,
  engineering: Cpu,
  projects: Layers,
  research: FlaskConical,
  achievements: Trophy,
  contact: Mail,
};

export default function OSNav({
  activeRouteOverride,
  xray,
  onToggleXray,
  onOpenRecruiter,
  onOpenPalette,
  onOpenResume,
}) {
  const [active, setActive] = useState('overview');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0);

      let current = 'overview';
      for (const sec of navSections) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.35) {
            current = sec.id;
          }
        }
      }
      setActive(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const jumpTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const activeSec = navSections.find((s) => s.id === active) || navSections[0];
  const displayRoute = active === 'projects' && activeRouteOverride ? activeRouteOverride : activeSec.route;

  return (
    <>
      <header className={`${styles.topBar} no-print`}>
        <div className={styles.topLeft}>
          <button
            className={styles.brand}
            onClick={() => jumpTo('overview')}
            aria-label="Scroll to Overview"
          >
            <span className={styles.brandMark} />
            <span className={styles.brandText}>{personal.osName}</span>
          </button>
          <span className={styles.divider} />
          <span className={styles.activeModule} title="Active route path">
            <span className={styles.routePrefix}>GET</span>
            <span className={styles.routePath}>{displayRoute}</span>
          </span>
        </div>

        <div className={styles.topRight}>
          <button
            className={`${styles.utilBtn} ${xray ? styles.utilActive : ''}`}
            onClick={onToggleXray}
            aria-pressed={xray}
            title="Toggle X-Ray Blueprint Mode (X)"
          >
            <Scan size={12} />
            <span className={styles.hideSm}>X-Ray</span>
            <kbd>X</kbd>
          </button>

          <button
            className={styles.utilBtn}
            onClick={onOpenRecruiter}
            title="Open 30-Second Recruiter Mode (R)"
          >
            <Zap size={12} />
            <span className={styles.hideSm}>Recruiter</span>
            <kbd>R</kbd>
          </button>

          <button
            className={styles.cmdBtn}
            onClick={onOpenPalette}
            aria-label="Open command palette"
          >
            <Command size={12} />
            <kbd>Ctrl K</kbd>
          </button>

          <button
            className={styles.resumeBtn}
            onClick={onOpenResume}
            aria-label="Open Resume"
          >
            <FileText size={12} />
            <span className={styles.hideXs}>Resume</span>
          </button>
        </div>

        <div className={styles.progressTrack}>
          <div className={styles.progressFill} style={{ width: `${progress}%` }} />
        </div>
      </header>

      <nav className={`${styles.rail} no-print`} aria-label="Primary navigation">
        {navSections.map((sec) => {
          const Icon = ICON_MAP[sec.id];
          const isActive = active === sec.id;
          return (
            <button
              key={sec.id}
              onClick={() => jumpTo(sec.id)}
              className={`${styles.railItem} ${isActive ? styles.railActive : ''}`}
              aria-label={`Navigate to ${sec.label}`}
              aria-current={isActive ? 'true' : undefined}
            >
              <Icon size={15} strokeWidth={isActive ? 2.2 : 1.7} />
              <span className={styles.tooltip}>
                <span className={styles.tooltipCode}>{sec.route}</span>
                {sec.label}
              </span>
              {isActive && (
                <motion.span
                  layoutId="rail-indicator"
                  className={styles.railDot}
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
            </button>
          );
        })}
      </nav>

      <nav className={`${styles.mobileDock} no-print`} aria-label="Mobile navigation">
        {navSections.map((sec) => {
          const Icon = ICON_MAP[sec.id];
          const isActive = active === sec.id;
          return (
            <button
              key={sec.id}
              onClick={() => jumpTo(sec.id)}
              className={`${styles.mobileItem} ${isActive ? styles.mobileActive : ''}`}
              aria-label={sec.label}
            >
              <Icon size={16} strokeWidth={isActive ? 2.2 : 1.6} />
              <span>{sec.label.slice(0, 4)}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
