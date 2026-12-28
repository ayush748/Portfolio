import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const BOOT_LINES = [
  'INIT AYUSH.OS // v2.0',
  'MOUNT /modules/architecture ... OK',
  'MOUNT /modules/projects ....... OK',
  'MOUNT /modules/research ....... OK',
  'ENVIRONMENT READY',
];

export default function BootScreen({ onDone }) {
  const [visible, setVisible] = useState(true);
  const [step, setStep] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((s) => (s < BOOT_LINES.length ? s + 1 : s));
    }, 145);

    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(() => onDone?.(), 320);
    }, 950);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="no-print"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          onClick={() => {
            setVisible(false);
            onDone?.();
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: '#07080a',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            cursor: 'pointer',
          }}
        >
          <div style={{ width: '100%', maxWidth: '420px', fontFamily: 'var(--font-mono)' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '18px',
                fontSize: '0.72rem',
                letterSpacing: '0.12em',
                color: '#b8ff38',
              }}
            >
              <span>● AYUSH.OS</span>
              <span style={{ color: '#5d6470' }}>BOOT SEQUENCE</span>
            </div>

            <div
              style={{
                borderTop: '1px solid rgba(255,255,255,0.1)',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                padding: '16px 0',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                fontSize: '0.74rem',
              }}
            >
              {BOOT_LINES.slice(0, step).map((line, i) => (
                <div
                  key={line}
                  style={{
                    color: i === BOOT_LINES.length - 1 ? '#b8ff38' : '#a1a8b3',
                    display: 'flex',
                    gap: '10px',
                  }}
                >
                  <span style={{ color: '#5d6470' }}>0{i + 1}</span>
                  <span>{line}</span>
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: '12px',
                height: '2px',
                background: 'rgba(255,255,255,0.08)',
                overflow: 'hidden',
              }}
            >
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.85, ease: 'easeInOut' }}
                style={{ height: '100%', background: '#b8ff38' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
