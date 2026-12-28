import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { research } from '../data/resumeData';
import styles from './Research.module.css';

const RESEARCH_TABS = [
  { id: 'abstract', label: 'ABSTRACT' },
  { id: 'architecture', label: 'MODEL ARCHITECTURE' },
  { id: 'xai', label: 'EXPLAINABLE AI' },
  { id: 'comparison', label: 'BENCHMARK MODELS' },
];

export default function Research() {
  const [tab, setTab] = useState('abstract');
  const [xaiBlend, setXaiBlend] = useState(65);
  const [xaiMethod, setXaiMethod] = useState(0);

  return (
    <section
      id="research"
      className="os-section"
      data-xray="Research.jsx // ICI3T 2026 inference pipeline + illustrative XAI slider"
    >
      <div className="os-container">
        <div className="section-meta">
          <span className="section-index">04 // RESEARCH PUBLICATION</span>
          <span>{research.conference} · {research.series}</span>
        </div>

        <div className={styles.headerGrid}>
          <div>
            <h2 className="section-heading" style={{ fontSize: 'clamp(1.75rem, 3.3vw, 2.7rem)' }}>
              {research.title}
            </h2>
            <div className={styles.metaRow}>
              <span className={styles.badgeLime}>{research.role}</span>
              <span className={styles.metaChip}>{research.conference}</span>
              <span className={styles.metaChip}>{research.series}</span>
              <span className={styles.metaChip}>{research.framework}</span>
            </div>
          </div>

          <div className={styles.kpiPair}>
            <div className={styles.kpi}>
              <span className={styles.kpiLabel}>REPORTED ACCURACY</span>
              <span className={styles.kpiVal}>{research.accuracy}</span>
              <span className={styles.kpiSub}>MobileNetV2</span>
            </div>
            <div className={styles.kpi}>
              <span className={styles.kpiLabel}>REPORTED F1-SCORE</span>
              <span className={`${styles.kpiVal} accent-blue`}>{research.f1Score}</span>
              <span className={styles.kpiSub}>4-Class Classification</span>
            </div>
          </div>
        </div>

        {/* Interactive Lab Tabs */}
        <div className={styles.tabBar} role="tablist" aria-label="Research details">
          {RESEARCH_TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              className={`${styles.tabBtn} ${tab === t.id ? styles.tabActive : ''}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className={styles.labPanel}>
          <AnimatePresence mode="wait">
            {tab === 'abstract' && (
              <motion.div
                key="abstract"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className={styles.abstractLayout}
              >
                <p className={styles.abstractText}>{research.abstract}</p>
                <div className={styles.factTable}>
                  <div className={styles.factRow}>
                    <span>DATASET</span>
                    <strong>{research.dataset}</strong>
                  </div>
                  <div className={styles.factRow}>
                    <span>TASK</span>
                    <strong>{research.task}</strong>
                  </div>
                  <div className={styles.factRow}>
                    <span>BACKBONE</span>
                    <strong>{research.backbone}</strong>
                  </div>
                  <div className={styles.factRow}>
                    <span>EXPLAINABILITY</span>
                    <strong>Grad-CAM, LIME, SHAP</strong>
                  </div>
                </div>
              </motion.div>
            )}

            {tab === 'architecture' && (
              <motion.div
                key="architecture"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className={styles.pipeline}
              >
                {[
                  { step: '01', title: 'PlantVillage Input', sub: '3,171 apple leaf images' },
                  { step: '02', title: 'Preprocessing', sub: 'Normalization & tensor prep' },
                  { step: '03', title: 'MobileNetV2 Backbone', sub: 'Transfer learning (TF/Keras)' },
                  { step: '04', title: '4-Class Classifier', sub: 'Disease class prediction' },
                  { step: '05', title: 'XAI Attribution', sub: 'Grad-CAM · LIME · SHAP' },
                ].map((stage, i) => (
                  <div key={stage.step} className={styles.stage}>
                    <span className={styles.stageStep}>STAGE {stage.step}</span>
                    <h4>{stage.title}</h4>
                    <p>{stage.sub}</p>
                    {i < 4 && <span className={styles.stageArrow}>→</span>}
                  </div>
                ))}
              </motion.div>
            )}

            {tab === 'xai' && (
              <motion.div
                key="xai"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
              >
                <div className={styles.xaiGrid}>
                  {research.xaiMethods.map((m, i) => (
                    <button
                      key={m.name}
                      type="button"
                      className={styles.xaiCol}
                      onClick={() => setXaiMethod(i)}
                      style={{
                        textAlign: 'left',
                        background: xaiMethod === i ? 'var(--lime-dim)' : 'transparent',
                        cursor: 'pointer',
                      }}
                    >
                      <span className={styles.xaiCode}>{m.code}</span>
                      <h3>{m.name}</h3>
                      <p>{m.desc}</p>
                    </button>
                  ))}
                </div>

                {/* Illustrative Explainability Blend Slider */}
                <div
                  style={{
                    border: '1px solid var(--border-strong)',
                    background: '#090b0f',
                    padding: '16px 18px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span className="sim-badge">Illustrative</span>
                      <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--text)' }}>
                        {research.xaiMethods[xaiMethod].name} OVERLAY BLEND: {xaiBlend}%
                      </span>
                    </div>
                    <span className="mono" style={{ fontSize: '0.62rem', color: 'var(--text-muted)' }}>
                      No dataset images bundled — conceptual attribution diagram
                    </span>
                  </div>

                  <div
                    style={{
                      position: 'relative',
                      height: '110px',
                      border: '1px solid var(--border)',
                      overflow: 'hidden',
                      background:
                        'repeating-linear-gradient(90deg, rgba(255,255,255,0.03) 0 1px, transparent 1px 24px), repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0 1px, transparent 1px 24px), #0c120d',
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      RAW LEAF INPUT (PlantVillage 4-Class)
                    </div>
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        width: `${xaiBlend}%`,
                        background:
                          xaiMethod === 0
                            ? 'radial-gradient(circle at 42% 52%, rgba(245,185,66,0.55), rgba(184,255,56,0.22) 45%, transparent 78%)'
                            : xaiMethod === 1
                            ? 'repeating-linear-gradient(135deg, rgba(184,255,56,0.28) 0 12px, rgba(100,163,255,0.16) 12px 24px)'
                            : 'linear-gradient(90deg, rgba(158,123,255,0.38), rgba(184,255,56,0.35), rgba(245,185,66,0.22))',
                        borderRight: '2px solid var(--lime)',
                        transition: 'width 0.08s linear',
                      }}
                    />
                  </div>

                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={xaiBlend}
                    onChange={(e) => setXaiBlend(Number(e.target.value))}
                    aria-label="Adjust illustrative explainability overlay slider"
                    style={{ width: '100%', accentColor: 'var(--lime)', cursor: 'pointer' }}
                  />
                  <div className="mono" style={{ fontSize: '0.66rem', color: 'var(--text-secondary)' }}>
                    Focus: {research.xaiMethods[xaiMethod].focusLabel}
                  </div>
                </div>
              </motion.div>
            )}

            {tab === 'comparison' && (
              <motion.div
                key="comparison"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className={styles.compView}
              >
                <p className={styles.compNote}>
                  Five neural architectures were evaluated in the study. Exact reported headline
                  metrics are shown exclusively for MobileNetV2 as cited in the research summary.
                </p>
                <div className={styles.compList}>
                  {research.comparedModels.map((model, idx) => {
                    const isPrimary = idx === 0;
                    return (
                      <div
                        key={model}
                        className={`${styles.compRow} ${isPrimary ? styles.compPrimary : ''}`}
                      >
                        <div className={styles.compModel}>
                          <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.68rem' }}>
                            0{idx + 1}
                          </span>
                          <strong>{model}</strong>
                          {isPrimary && <span className={styles.primaryTag}>PRIMARY</span>}
                        </div>
                        <span className={styles.compStat}>
                          {isPrimary
                            ? `Accuracy: ${research.accuracy} · F1-Score: ${research.f1Score}`
                            : 'Comparative baseline evaluated'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
