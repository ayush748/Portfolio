import { useState } from 'react';
import { GitBranch, GitCommit } from 'lucide-react';
import { gitHistory } from '../data/resumeData';
import styles from './GitHistory.module.css';

export default function GitHistory() {
  const [idx, setIdx] = useState(gitHistory.length - 1);
  const current = gitHistory[idx];

  return (
    <div className={styles.wrap} data-xray="GitHistory.jsx // scrubbable verified commit graph">
      <div className={styles.header}>
        <div className={styles.titleRow}>
          <GitBranch size={14} className="accent-lime" />
          <span className={styles.title}>GIT HISTORY OF ME // VERIFIED DATES ONLY</span>
        </div>
        <span className={styles.counter}>
          HEAD → {current.hash} ({idx + 1}/{gitHistory.length})
        </span>
      </div>

      {/* Commit graph track */}
      <div className={styles.graph}>
        {gitHistory.map((c, i) => {
          const isSelected = i === idx;
          const isPast = i <= idx;
          return (
            <button
              key={c.hash}
              type="button"
              className={`${styles.commitNode} ${isSelected ? styles.commitActive : ''}`}
              onClick={() => setIdx(i)}
              aria-label={`Inspect commit ${c.label}`}
            >
              <span
                className={styles.branchBar}
                style={{ background: isPast ? c.color : 'var(--border-strong)' }}
              />
              <span
                className={styles.dot}
                style={{
                  borderColor: c.color,
                  background: isSelected ? c.color : '#0b0d11',
                }}
              />
              <span className={styles.nodeBranch}>{c.branch}</span>
              <span className={styles.nodeDate}>{c.date}</span>
            </button>
          );
        })}
      </div>

      {/* Scrubber slider */}
      <input
        type="range"
        min={0}
        max={gitHistory.length - 1}
        value={idx}
        onChange={(e) => setIdx(Number(e.target.value))}
        className={styles.slider}
        aria-label="Scrub commit history"
      />

      {/* Selected commit detail */}
      <div className={styles.detail}>
        <div className={styles.detailTop}>
          <GitCommit size={14} style={{ color: current.color }} />
          <strong className={styles.detailLabel}>{current.label}</strong>
          <span className={styles.detailBadge} style={{ borderColor: current.color, color: current.color }}>
            {current.branch}
          </span>
          <span className={styles.detailDate}>{current.date}</span>
        </div>
        <p className={styles.detailText}>{current.detail}</p>
      </div>
    </div>
  );
}
