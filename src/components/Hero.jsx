import { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Mail, ExternalLink, ChevronDown, Code, Cpu, Trophy, Sparkles, Zap } from 'lucide-react';
import GithubIcon from './icons/GithubIcon';
import { personal } from '../data/resumeData';
import styles from './Hero.module.css';

const PHRASES = [
  'Full Stack Developer',
  'TypeScript Expert',
  'Next.js Builder',
  'LeetCode 1625 Rated',
  'C++ Programmer',
  'CodeChef 3★ (1643)',
  'SaaS Architect',
  'Codeforces Pupil',
];

function TypedText() {
  const [text, setText] = useState('');
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const timer = useRef();

  useEffect(() => {
    const phrase = PHRASES[phraseIdx];
    const speed = deleting ? 35 : 75;

    timer.current = setTimeout(() => {
      if (!deleting) {
        setText(phrase.slice(0, charIdx + 1));
        setCharIdx(i => i + 1);
        if (charIdx + 1 === phrase.length) setTimeout(() => setDeleting(true), 2000);
      } else {
        setText(phrase.slice(0, charIdx - 1));
        setCharIdx(i => i - 1);
        if (charIdx - 1 === 0) {
          setDeleting(false);
          setPhraseIdx(i => (i + 1) % PHRASES.length);
        }
      }
    }, speed);
    return () => clearTimeout(timer.current);
  }, [charIdx, deleting, phraseIdx]);

  return (
    <span className={styles.typed}>
      {text}<span className={styles.cursor}>|</span>
    </span>
  );
}

function AnimatedCounter({ target, label, suffix = '+', delay = 0 }) {
  const [count, setCount] = useState(0);
  const ref = useRef();
  const observed = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !observed.current) {
        observed.current = true;
        setTimeout(() => {
          const start = Date.now();
          const dur = 1800;
          const tick = () => {
            const p = Math.min((Date.now() - start) / dur, 1);
            const ease = 1 - Math.pow(1 - p, 4);
            setCount(Math.floor(target * ease));
            if (p < 1) requestAnimationFrame(tick);
            else setCount(target);
          };
          tick();
        }, delay);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, delay]);

  return (
    <div ref={ref} className={styles.statItem}>
      <motion.span
        className={styles.statNum}
        initial={{ scale: 0.5, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: delay / 1000, type: 'spring', stiffness: 200 }}
      >
        {count}{suffix}
      </motion.span>
      <span className={styles.statLabel}>{label}</span>
    </div>
  );
}

/* ── Magnetic button ────────────────────────────────── */
function MagneticButton({ children, href, className, target, rel, onClick }) {
  const ref = useRef();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  const onMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.25);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.25);
  };
  const onMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.a
      ref={ref}
      href={href}
      className={className}
      target={target}
      rel={rel}
      onClick={onClick}
      style={{ x: springX, y: springY }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.a>
  );
}

/* ── Orbit ring with icons ──────────────────────────── */
function OrbitRing({ icons, radius, duration, reverse, className }) {
  return (
    <motion.div
      className={`${styles.orbit} ${className || ''}`}
      style={{ width: radius * 2, height: radius * 2 }}
      animate={{ rotate: reverse ? -360 : 360 }}
      transition={{ duration, repeat: Infinity, ease: 'linear' }}
    >
      {icons.map((icon, i) => {
        const angle = (i / icons.length) * 360;
        const rad = (angle * Math.PI) / 180;
        const x = radius + radius * Math.cos(rad) - 18;
        const y = radius + radius * Math.sin(rad) - 18;
        return (
          <motion.div
            key={i}
            className={styles.orbitIcon}
            style={{ left: x, top: y }}
            animate={{ rotate: reverse ? 360 : -360 }}
            transition={{ duration, repeat: Infinity, ease: 'linear' }}
          >
            {icon}
          </motion.div>
        );
      })}
    </motion.div>
  );
}

const containerMotion = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};
const itemMotion = {
  hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function Hero() {
  const scrollDown = () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.inner}>
        {/* LEFT CONTENT */}
        <motion.div
          className={styles.content}
          variants={containerMotion}
          initial="hidden"
          animate="visible"
        >
          {/* Status badge */}
          <motion.div variants={itemMotion} className={styles.badge}>
            <span className={styles.dot} />
            Open to Opportunities
          </motion.div>

          {/* Name */}
          <motion.h1 variants={itemMotion} className={styles.title}>
            <span className={styles.greeting}>Hi, I'm</span>
            <span className={styles.nameGrad}>Ayush</span>
            <span className={styles.nameGrad}>Tiwari</span>
          </motion.h1>

          {/* Typed subtitle */}
          <motion.div variants={itemMotion} className={styles.subtitle}>
            <Code size={16} className={styles.codeIcon} />
            <TypedText />
          </motion.div>

          {/* Short bio */}
          <motion.p variants={itemMotion} className={styles.desc}>
            CS undergraduate at <strong>Chandigarh University</strong> (CGPA: 8.1). Building scalable full-stack apps with React, Next.js & Node.js. <strong>1000+</strong> DSA problems solved across platforms.
          </motion.p>

          {/* Highlight chips */}
          <motion.div variants={itemMotion} className={styles.chips}>
            {[
              { icon: '🏆', text: 'LeetCode 1625', color: '#ffb800' },
              { icon: '⭐', text: 'CodeChef 3★ 1643', color: '#f5a623' },
              { icon: '💙', text: 'CF Pupil 1257', color: '#6b9cf5' },
              { icon: '🥇', text: 'GR #152 CC S227', color: '#00ff88' },
            ].map((chip, i) => (
              <motion.span
                key={i}
                className={styles.chip}
                style={{ '--chip-color': chip.color }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + i * 0.1, type: 'spring', stiffness: 300 }}
                whileHover={{ scale: 1.08, y: -3 }}
              >
                <span>{chip.icon}</span> {chip.text}
              </motion.span>
            ))}
          </motion.div>

          {/* CTA buttons */}
          <motion.div variants={itemMotion} className={styles.ctas}>
            <MagneticButton
              href="#projects"
              className={`btn-primary ${styles.ctaBtn}`}
              onClick={e => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}
            >
              <Sparkles size={16} /> View My Work
            </MagneticButton>
            <MagneticButton href={`mailto:${personal.email}`} className={`btn-secondary ${styles.ctaBtn}`}>
              <Mail size={15} /> Hire Me
            </MagneticButton>
            <MagneticButton href={personal.github} target="_blank" rel="noopener noreferrer" className={`btn-ghost ${styles.ctaBtn}`}>
              <GithubIcon size={16} />
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* RIGHT — 3D AVATAR WITH ORBITS */}
        <motion.div
          className={styles.visual}
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* Animated glow blobs */}
          <motion.div
            className={styles.glowBlob1}
            animate={{ x: [0, 20, -10, 0], y: [0, -15, 10, 0], scale: [1, 1.2, 0.9, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className={styles.glowBlob2}
            animate={{ x: [0, -15, 10, 0], y: [0, 10, -20, 0], scale: [1, 0.9, 1.15, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Orbit rings */}
          <OrbitRing
            icons={[
              <span style={{fontSize:'1rem'}}>⚛️</span>,
              <span style={{fontSize:'1rem'}}>🔷</span>,
              <span style={{fontSize:'1rem'}}>▲</span>,
              <span style={{fontSize:'1rem'}}>🟢</span>,
            ]}
            radius={170}
            duration={20}
            className={styles.orbitOuter}
          />
          <OrbitRing
            icons={[
              <Cpu size={16} style={{color:'#7c5af5'}} />,
              <Trophy size={16} style={{color:'#ffb800'}} />,
              <Zap size={16} style={{color:'#00ff88'}} />,
            ]}
            radius={130}
            duration={15}
            reverse
            className={styles.orbitInner}
          />

          {/* Avatar */}
          <div className={styles.avatarWrap}>
            <motion.div
              className={styles.avatarBorder}
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            />
            <motion.img
              src={personal.avatar}
              alt="Ayush Tiwari"
              className={styles.avatar}
              whileHover={{ scale: 1.06 }}
              transition={{ type: 'spring', stiffness: 300 }}
            />
            <motion.div
              className={styles.verifyBadge}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.2, type: 'spring', stiffness: 400 }}
            >
              ✓
            </motion.div>
          </div>

          {/* Floating info cards */}
          {[
            { top: '0%', left: '-10%', icon: '💻', title: 'Next.js + TS', sub: 'Full Stack', delay: 0.8, dx: 5, dy: -8 },
            { bottom: '5%', left: '-15%', icon: '📊', title: '1000+ Solved', sub: 'DSA Master', delay: 1.0, dx: -4, dy: 6 },
            { top: '10%', right: '-8%', icon: '🏆', title: 'Top Ranker', sub: 'GR #152', delay: 0.9, dx: 6, dy: -5 },
            { bottom: '20%', right: '-12%', icon: '⚡', title: 'CGPA 8.1', sub: 'CU Mohali', delay: 1.1, dx: -5, dy: 7 },
          ].map((card, i) => (
            <motion.div
              key={i}
              className={styles.floatCard}
              style={{ top: card.top, left: card.left, bottom: card.bottom, right: card.right }}
              initial={{ opacity: 0, scale: 0.6, filter: 'blur(10px)' }}
              animate={{
                opacity: 1, scale: 1, filter: 'blur(0px)',
                y: [0, card.dy, 0],
                x: [0, card.dx, 0],
              }}
              transition={{
                opacity: { delay: card.delay, duration: 0.5 },
                scale: { delay: card.delay, duration: 0.5 },
                y: { delay: card.delay + 0.5, duration: 4 + i * 0.5, repeat: Infinity, ease: 'easeInOut' },
                x: { delay: card.delay + 0.5, duration: 5 + i * 0.5, repeat: Infinity, ease: 'easeInOut' },
              }}
              whileHover={{ scale: 1.12, zIndex: 10 }}
            >
              <span className={styles.fcIcon}>{card.icon}</span>
              <div>
                <div className={styles.fcTitle}>{card.title}</div>
                <div className={styles.fcSub}>{card.sub}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Stats bar */}
      <motion.div
        className={styles.statsBar}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.7 }}
      >
        <AnimatedCounter target={1000} label="Problems Solved" delay={200} />
        <div className={styles.statDiv} />
        <AnimatedCounter target={1625} label="LC Rating" suffix="" delay={400} />
        <div className={styles.statDiv} />
        <AnimatedCounter target={1643} label="CC Rating" suffix="" delay={600} />
        <div className={styles.statDiv} />
        <AnimatedCounter target={1257} label="CF Max" suffix="" delay={800} />
        <div className={styles.statDiv} />
        <AnimatedCounter target={41} label="Repositories" delay={1000} />
      </motion.div>

      {/* Scroll cue */}
      <motion.button
        className={styles.scrollBtn}
        onClick={scrollDown}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 2 }, y: { delay: 2, duration: 2, repeat: Infinity, ease: 'easeInOut' } }}
      >
        <span>Scroll Down</span>
        <ChevronDown size={16} />
      </motion.button>
    </section>
  );
}
