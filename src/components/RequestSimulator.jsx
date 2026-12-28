import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, RotateCcw } from 'lucide-react';
import styles from './RequestSimulator.module.css';

const SERVICES = [
  { id: 'client', label: 'Client', route: 'origin' },
  { id: 'gateway', label: 'API Gateway', route: '/edge' },
  { id: 'profile', label: 'Profile', route: '/about' },
  { id: 'projects', label: 'Projects', route: '/projects' },
  { id: 'research', label: 'Research', route: '/research' },
  { id: 'contact', label: 'Contact', route: '/contact' },
];

const HOP_LOGS = [
  { node: 'gateway', text: 'EDGE   → POST /sys/handshake routed via API Gateway' },
  { node: 'profile', text: '200 OK ← ProfileService: Ayush Tiwari (B.E. CSE 2027, CGPA 8.17)' },
  { node: 'projects', text: '200 OK ← ProjectsService: 7 systems indexed (3 flagship)' },
  { node: 'research', text: '200 OK ← ResearchService: ICI3T 2026 MobileNetV2 + XAI' },
  { node: 'contact', text: '200 OK ← ContactService: ready (mailto / resume endpoint)' },
];

export default function RequestSimulator({ onAssembled }) {
  const [phase, setPhase] = useState('idle'); // idle | running | done
  const [activeIdx, setActiveIdx] = useState(-1);
  const [logs, setLogs] = useState([]);

  const runRequest = () => {
    if (phase === 'running') return;
    setPhase('running');
    setLogs([]);
    setActiveIdx(0);

    HOP_LOGS.forEach((entry, i) => {
      setTimeout(() => {
        setActiveIdx(i + 1);
        setLogs((prev) => [...prev, entry]);
        if (i === HOP_LOGS.length - 1) {
          setPhase('done');
          onAssembled?.();
        }
      }, (i + 1) * 320);
    });
  };

  const reset = () => {
    setPhase('idle');
    setActiveIdx(-1);
    setLogs([]);
  };

  return (
    <div className={styles.panel} data-xray="RequestSimulator.jsx // hero fan-out demo (simulation)">
      <div className={styles.topBar}>
        <div className={styles.titleRow}>
          <span className="sim-badge">Simulation</span>
          <span className={styles.title}>REQUEST TRACE // FAN-OUT</span>
        </div>
        <div className={styles.controls}>
          {phase === 'done' && (
            <button type="button" className={styles.resetBtn} onClick={reset} aria-label="Reset simulation">
              <RotateCcw size={12} />
              Reset
            </button>
          )}
          <button
            type="button"
            className="btn-lime"
            style={{ padding: '7px 14px', fontSize: '0.68rem' }}
            onClick={runRequest}
            disabled={phase === 'running'}
          >
            <Send size={12} />
            {phase === 'running' ? 'Routing...' : 'Send Request'}
          </button>
        </div>
      </div>

      {/* Packet path visualizer */}
      <div className={styles.pipeline}>
        {SERVICES.map((svc, idx) => {
          const isReached = activeIdx >= idx;
          const isCurrent = activeIdx === idx && phase === 'running';
          return (
            <div key={svc.id} className={styles.nodeWrap}>
              <motion.div
                className={`${styles.node} ${isReached ? styles.nodeReached : ''} ${
                  isCurrent ? styles.nodeCurrent : ''
                }`}
                animate={isCurrent ? { scale: [1, 1.06, 1] } : { scale: 1 }}
                transition={{ duration: 0.25 }}
              >
                <span className={styles.nodeDot} />
                <span className={styles.nodeLabel}>{svc.label}</span>
              </motion.div>
              {idx < SERVICES.length - 1 && (
                <div className={`${styles.edge} ${activeIdx > idx ? styles.edgeLit : ''}`} />
              )}
            </div>
          );
        })}
      </div>

      {/* Log output */}
      <div className={styles.logBox} aria-live="polite">
        {logs.length === 0 ? (
          <div className={styles.placeholder}>
            Click &ldquo;Send Request&rdquo; to trace a simulated packet through the API Gateway.
          </div>
        ) : (
          logs.map((line) => (
            <div key={line.node} className={styles.logLine}>
              <span className={line.node === 'gateway' ? styles.logBlue : styles.logLime}>●</span>
              <span>{line.text}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
