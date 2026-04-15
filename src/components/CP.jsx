import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Trophy, Star, Zap, Globe } from 'lucide-react';
import { cpProfiles, achievements } from '../data/resumeData';
import CPGlobe from './three/CPGlobe';
import styles from './CP.module.css';

const PLATFORM_ICONS = { LeetCode: '💛', CodeChef: '⭐', Codeforces: '💙', Codolio: '🌐' };

function LeetCodeDonut() {
  const canvasRef = useRef();
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !drawn) { setDrawn(true); drawDonut(); obs.disconnect(); }
    }, { threshold: 0.5 });
    if (canvasRef.current) obs.observe(canvasRef.current);
    return () => obs.disconnect();
  }, [drawn]);

  const drawDonut = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = 180, H = 180, cx = 90, cy = 90, r = 70, lw = 14;
    const segments = [
      { val: 391, color: '#00b8a3' },
      { val: 307, color: '#ffb800' },
      { val: 36,  color: '#ef4743' },
    ];
    const total = segments.reduce((a, s) => a + s.val, 0);
    let startAngle = -Math.PI / 2;
    let progress = 0;

    const frame = () => {
      progress = Math.min(progress + 0.025, 1);
      ctx.clearRect(0, 0, W, H);
      // BG
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = lw; ctx.stroke();
      // Segments
      let sa = -Math.PI / 2;
      segments.forEach(seg => {
        const angle = (seg.val / total) * Math.PI * 2 * progress;
        ctx.beginPath(); ctx.arc(cx, cy, r, sa, sa + angle);
        ctx.strokeStyle = seg.color; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.stroke();
        sa += angle;
      });
      if (progress < 1) requestAnimationFrame(frame);
    };
    frame();
  };

  return (
    <div className={styles.donutWrap}>
      <canvas ref={canvasRef} width={180} height={180} />
      <div className={styles.donutLabel}>
        <span className={styles.donutNum}>734</span>
        <span className={styles.donutSub}>Solved</span>
      </div>
    </div>
  );
}

function CPCard({ profile, index }) {
  return (
    <motion.div
      className={styles.cpCard}
      style={{ '--card-color': profile.color, '--card-bg': profile.bg, '--card-border': profile.border }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -6, borderColor: profile.color }}
    >
      <div className={styles.cpCardTop}>
        <div className={styles.cpInfo}>
          <div className={styles.cpIconBox} style={{ background: profile.bg, border: `1px solid ${profile.border}` }}>
            <span style={{ color: profile.color, fontSize: '1.1rem', fontWeight: 900 }}>
              {PLATFORM_ICONS[profile.platform]}
            </span>
          </div>
          <div>
            <div className={styles.cpName}>{profile.platform}</div>
            <div className={styles.cpHandle} style={{ color: profile.color }}>{profile.handle}</div>
          </div>
        </div>
        <span className={styles.cpBadge} style={{ background: profile.bg, border: `1px solid ${profile.border}`, color: profile.color }}>
          {profile.badge}
        </span>
      </div>

      {/* Stats row */}
      <div className={styles.cpStats}>
        {profile.rating && (
          <div className={styles.cpStat}>
            <span className={styles.cpStatVal} style={{ color: profile.color }}>{profile.rating}</span>
            <span className={styles.cpStatLbl}>{profile.maxRating ? `Max: ${profile.maxRating}` : 'Rating'}</span>
          </div>
        )}
        {profile.stars && (
          <div className={styles.cpStat}>
            <span className={styles.cpStatVal} style={{ color: '#f5a623' }}>{profile.stars}</span>
            <span className={styles.cpStatLbl}>Stars</span>
          </div>
        )}
        {profile.globalRank && (
          <div className={styles.cpStat}>
            <span className={styles.cpStatVal}>{profile.globalRank}</span>
            <span className={styles.cpStatLbl}>Global Rank</span>
          </div>
        )}
        {profile.solved && (
          <div className={styles.cpStat}>
            <span className={styles.cpStatVal} style={{ color: profile.color }}>{profile.solved}</span>
            <span className={styles.cpStatLbl}>Solved</span>
          </div>
        )}
        {profile.contests && (
          <div className={styles.cpStat}>
            <span className={styles.cpStatVal}>{profile.contests}</span>
            <span className={styles.cpStatLbl}>Contests</span>
          </div>
        )}
      </div>

      {/* Achievements */}
      <div className={styles.cpAchievements}>
        {profile.achievements?.map((a, i) => (
          <span key={i} className={styles.cpAchItem}>🏅 {a}</span>
        ))}
      </div>

      <motion.a
        href={profile.url}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.cpBtn}
        style={{ color: profile.color, borderColor: profile.border, background: profile.bg }}
        whileHover={{ x: 4 }}
      >
        View Profile <ExternalLink size={13} />
      </motion.a>
    </motion.div>
  );
}

export default function CP() {
  return (
    <section id="cp" className="section">
      <div className="container">
        <div className="section-header">
          <motion.span className="section-tag" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            Competitive Programming
          </motion.span>
          <motion.h2 className="section-title" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            Algorithmic Excellence
          </motion.h2>
          <motion.p className="section-sub" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            1000+ problems solved across LeetCode, CodeChef, Codeforces & Codolio
          </motion.p>
        </div>

        {/* LeetCode Feature Card */}
        <motion.div
          className={styles.lcCard}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className={styles.lcLeft}>
            <div className={styles.lcHeader}>
              <span className={styles.lcIcon}>💛</span>
              <div>
                <div className={styles.lcTitle}>LeetCode</div>
                <div className={styles.lcHandle}>@ayushpro_547</div>
              </div>
            </div>
            <div className={styles.lcBigStats}>
              {[
                { val: '734', lbl: 'Problems Solved' },
                { val: '1625', lbl: 'Current Rating' },
                { val: '1676', lbl: 'Max Rating' },
                { val: '#74,982', lbl: 'Global Rank' },
              ].map((s, i) => (
                <div key={i} className={styles.lcBigStat}>
                  <span className={styles.lcBigVal}>{s.val}</span>
                  <span className={styles.lcBigLbl}>{s.lbl}</span>
                </div>
              ))}
            </div>

            {/* Difficulty breakdown */}
            <div className={styles.diffBars}>
              {[
                { label: 'Easy', val: 391, total: 937, color: '#00b8a3', pct: 42 },
                { label: 'Medium', val: 307, total: 2042, color: '#ffb800', pct: 15 },
                { label: 'Hard', val: 36, total: 923, color: '#ef4743', pct: 4 },
              ].map((d, i) => (
                <DiffBar key={d.label} {...d} index={i} />
              ))}
            </div>

            <motion.a href="https://leetcode.com/u/ayushpro_547/" target="_blank" rel="noopener noreferrer"
              className={styles.lcBtn} whileHover={{ x: 4 }}>
              View LeetCode Profile <ExternalLink size={13} />
            </motion.a>
          </div>
          <LeetCodeDonut />
        </motion.div>

        {/* Platform Cards */}
        <div className={styles.cpGrid}>
          {cpProfiles.slice(1).map((p, i) => <CPCard key={p.platform} profile={p} index={i} />)}
        </div>

        {/* Globe + Achievements */}
        <div className={styles.bottomRow}>
          <motion.div
            className={`glass-card ${styles.globeCard}`}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h3 className={styles.globeTitle}>Global Competitive Programming</h3>
            <p className={styles.globeSub}>Drag to explore • Competing across platforms worldwide</p>
            <CPGlobe />
          </motion.div>

          <motion.div
            className={`glass-card ${styles.achCard}`}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className={styles.achTitle}><Trophy size={20}/> Achievements</h3>
            <div className={styles.achList}>
              {achievements.map((a, i) => (
                <motion.div
                  key={i}
                  className={styles.achItem}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ x: 6, background: 'rgba(0,212,255,0.06)' }}
                >
                  <span className={styles.achIcon}>{a.icon}</span>
                  <span className={styles.achText}>{a.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function DiffBar({ label, val, total, color, pct, index }) {
  const [w, setW] = useState(0);
  const ref = useRef();
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setTimeout(() => setW(pct), index * 150 + 300); obs.disconnect(); }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [pct, index]);

  return (
    <div ref={ref} className={styles.diffBar}>
      <div className={styles.diffBarLabel}>
        <span className={styles.diffDot} style={{ background: color }} />
        <span style={{ color }}>{label}</span>
        <span className={styles.diffCount}>{val} / {total}</span>
      </div>
      <div className={styles.diffTrack}>
        <div className={styles.diffFill} style={{ width: `${w}%`, background: color, transition: 'width 1.5s cubic-bezier(0.34,1.56,0.64,1)' }} />
      </div>
    </div>
  );
}
