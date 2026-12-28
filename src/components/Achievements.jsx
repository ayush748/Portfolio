import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Code2,
  Flame,
  Trophy,
  BarChart3,
} from 'lucide-react';
import { achievements, education, certifications } from '../data/resumeData';
import styles from './Achievements.module.css';

function Counter({ value, suffix = '' }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const duration = 1000;
          const tick = (now) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setDisplay(Math.round(value * eased));
            if (p < 1) requestAnimationFrame(tick);
            else setDisplay(value);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

function PlatformIcon({ id }) {
  if (id === 'leetcode') return <Code2 size={16} />;
  if (id === 'codechef') return <Flame size={16} />;
  return <BarChart3 size={16} />;
}

function DifficultyDonut({ data }) {
  const total = data.reduce((sum, d) => sum + d.count, 0);
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  let cumulative = 0;

  return (
    <div className={styles.donutWrap}>
      <svg viewBox="0 0 156 156" className={styles.donutSvg} role="img" aria-label="Problem difficulty distribution chart">
        <circle
          cx="78"
          cy="78"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="16"
        />
        {data.map((seg) => {
          const frac = seg.count / total;
          const dash = frac * circumference;
          const offset = -cumulative * circumference;
          cumulative += frac;
          return (
            <circle
              key={seg.label}
              cx="78"
              cy="78"
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth="16"
              strokeDasharray={`${dash} ${circumference - dash}`}
              strokeDashoffset={offset}
              transform="rotate(-90 78 78)"
            />
          );
        })}
      </svg>
      <div className={styles.donutCenter}>
        <span className={styles.donutTotal}>{total}</span>
        <span className={styles.donutSub}>CLASSIFIED</span>
      </div>
    </div>
  );
}

export default function Achievements() {
  const totalContests = achievements.platforms.reduce((s, p) => s + p.contests, 0);
  const diffTotal = achievements.difficulty.reduce((s, d) => s + d.count, 0);

  return (
    <section
      id="achievements"
      className="os-section"
      data-xray="Achievements.jsx // Codolio verified CP performance dashboard"
    >
      <div className="os-container">
        <div className="section-meta">
          <span className="section-index">05 // COMPETITIVE PROGRAMMING</span>
          <span>VERIFIED PROFILE STATISTICS</span>
        </div>

        <div className={styles.headerRow}>
          <div>
            <h2 className="section-heading">Performance Dashboard</h2>
            <p className="section-lead">
              Algorithmic problem solving, contest participation, and platform ratings aggregated
              from Codolio. <span className={styles.manualNote}>{achievements.verifiedNote}.</span>
            </p>
          </div>
          <a
            href={achievements.codolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-lime"
          >
            <Trophy size={14} />
            View Codolio Profile
            <ArrowUpRight size={14} />
          </a>
        </div>

        {/* Top KPI Telemetry Strip */}
        <div className={styles.metricsGrid}>
          {achievements.heroStats.map((m, idx) => (
            <motion.div
              key={m.code}
              className={styles.metricCell}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <span className={styles.metricCode}>{m.code}</span>
              <span className={`${styles.metricVal} ${styles[`val_${m.accent}`]}`}>
                <Counter value={m.value} suffix={m.suffix} />
              </span>
              <span className={styles.metricLabel}>{m.label}</span>
            </motion.div>
          ))}
        </div>

        {/* Platform Rating Cards (with current vs max bars) */}
        <div className={styles.platformGrid}>
          {achievements.platforms.map((p, idx) => {
            const currentPct = Math.min(100, (p.rating / p.scaleMax) * 100);
            const maxPct = Math.min(100, (p.maxRating / p.scaleMax) * 100);

            return (
              <motion.a
                key={p.id}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.platformCard}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                <div className={styles.cardTop}>
                  <div className={styles.platformId}>
                    <span className={`${styles.iconBox} ${styles[`val_${p.accent}`]}`}>
                      <PlatformIcon id={p.id} />
                    </span>
                    <div>
                      <div className={styles.platformName}>{p.name}</div>
                      <div className={styles.platformHandle}>@{p.handle}</div>
                    </div>
                  </div>
                  <span className={`${styles.rankBadge} ${styles[`badge_${p.accent}`]}`}>
                    {p.rank}
                  </span>
                </div>

                <div className={styles.ratingRow}>
                  <div>
                    <span className={styles.ratingMeta}>CURRENT</span>
                    <div className={`${styles.ratingNum} ${styles[`val_${p.accent}`]}`}>
                      {p.rating.toLocaleString()}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span className={styles.ratingMeta}>MAXIMUM</span>
                    <div className={styles.ratingMax}>{p.maxRating.toLocaleString()}</div>
                  </div>
                </div>

                <div className={styles.barTrack} aria-label={`${p.name} rating ${p.rating}, max ${p.maxRating}`}>
                  <motion.div
                    className={styles.barMax}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${maxPct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                  />
                  <motion.div
                    className={`${styles.barCurrent} ${styles[`bg_${p.accent}`]}`}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${currentPct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.15 }}
                  />
                </div>

                <div className={styles.cardFoot}>
                  <span>{p.contests} Contests Attended</span>
                  <span className={styles.openLink}>
                    Profile <ArrowUpRight size={12} />
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Analytics Split: Difficulty Distribution + Contest Participation */}
        <div className={styles.analyticsSplit}>
          {/* Difficulty Distribution (LeetCode Verified Breakdown) */}
          <div className={styles.analyticsPanel}>
            <div className={styles.panelHead}>
              <span className={styles.panelTag}>LEETCODE DIFFICULTY DISTRIBUTION</span>
              <span className={styles.panelSub}>
                {achievements.leetcodeSummary.solved} / {achievements.leetcodeSummary.total.toLocaleString()} ({achievements.leetcodeSummary.completion}) · {achievements.leetcodeSummary.attempting} Attempting
              </span>
            </div>

            <div className={styles.diffBody}>
              <DifficultyDonut data={achievements.difficulty} />

              <div className={styles.diffBars}>
                {achievements.difficulty.map((d) => {
                  const sharePct = Math.round((d.count / diffTotal) * 100);
                  const completionWidth = parseFloat(d.pct);
                  return (
                    <div key={d.label} className={styles.diffItem}>
                      <div className={styles.diffRow}>
                        <span className={styles.diffLabel}>
                          <span className={styles.diffDot} style={{ background: d.color }} />
                          {d.label}
                        </span>
                        <span className={styles.diffVal}>
                          {d.count} / {d.total.toLocaleString()} <span className={styles.diffPct}>({d.pct} · {sharePct}% share)</span>
                        </span>
                      </div>
                      <div className={styles.diffTrack}>
                        <motion.div
                          className={styles.diffFill}
                          style={{ background: d.color }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${completionWidth}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.65 }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Contest Participation Breakdown */}
          <div className={styles.analyticsPanel}>
            <div className={styles.panelHead}>
              <span className={styles.panelTag}>CONTEST PARTICIPATION</span>
              <span className={styles.panelSub}>{totalContests} total contests</span>
            </div>

            <div className={styles.contestBars}>
              {achievements.platforms.map((p) => {
                const share = Math.round((p.contests / totalContests) * 100);
                return (
                  <div key={p.id} className={styles.contestItem}>
                    <div className={styles.diffRow}>
                      <span className={styles.contestName}>{p.name}</span>
                      <span className={styles.diffVal}>
                        {p.contests} <span className={styles.diffPct}>({share}%)</span>
                      </span>
                    </div>
                    <div className={styles.diffTrack}>
                      <motion.div
                        className={`${styles.diffFill} ${styles[`bg_${p.accent}`]}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${share}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.65 }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className={styles.syncNote}>
              Static snapshot — manually updated from Codolio profile. Does not auto-poll external APIs.
            </div>
          </div>
        </div>

        {/* Super Elite Kargil Batch Recognition */}
        {achievements.recognition.map((rec) => (
          <div key={rec.title} className={styles.honorBar}>
            <div className={styles.honorLeft}>
              <Award size={18} className="accent-lime" />
              <div>
                <div className={styles.honorTitle}>{rec.title}</div>
                <div className={styles.honorSub}>
                  {rec.org} — {rec.detail}
                </div>
              </div>
            </div>
            <span className={styles.honorTag}>{rec.tag}</span>
          </div>
        ))}

        {/* Quick Unified Profile Links */}
        <div className={styles.profilesGrid}>
          {achievements.profiles.map((prof) => (
            <a
              key={prof.platform}
              href={prof.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.profileRow}
            >
              <div>
                <span className={styles.profilePlatform}>{prof.platform}</span>
                <span className={styles.profileHandle}>{prof.handle}</span>
              </div>
              <div className={styles.profileRight}>
                <span className={styles.profileRating}>{prof.ratingLabel}</span>
                <ArrowUpRight size={14} className={styles.profileArrow} />
              </div>
            </a>
          ))}
        </div>

        {/* Compact Education & Certifications Timeline */}
        <div className={styles.eduSplit}>
          <div className={styles.eduCol}>
            <div className={styles.subHeader}>EDUCATION // TIMELINE</div>
            <div className={styles.timeline}>
              {education.map((ed) => (
                <div key={ed.credential} className={styles.timelineItem}>
                  <span className={styles.tlDot} />
                  <div className={styles.tlBody}>
                    <div className={styles.tlTop}>
                      <strong>{ed.institution}</strong>
                      <span className="mono accent-lime" style={{ fontSize: '0.72rem' }}>
                        {ed.score}
                      </span>
                    </div>
                    <div className={styles.tlSub}>
                      <span>{ed.credential}</span>
                      {ed.period && (
                        <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                          {ed.period}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.eduCol}>
            <div className={styles.subHeader}>CERTIFICATIONS // VERIFIED</div>
            <div className={styles.certList}>
              {certifications.map((c) => (
                <div key={c.code} className={styles.certRow}>
                  <span className={styles.certCode}>{c.code}</span>
                  <div>
                    <div className={styles.certName}>{c.name}</div>
                    <div className={styles.certIssuer}>{c.issuer}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
