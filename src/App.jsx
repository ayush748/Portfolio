<<<<<<< HEAD
import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import './styles/globals.css';
import BootScreen from './components/BootScreen';
import CustomCursor from './components/CustomCursor';
import OSNav from './components/OSNav';
import CommandPalette from './components/CommandPalette';
import RecruiterMode from './components/RecruiterMode';
import ResumeModal from './components/ResumeModal';
import Hero from './components/Hero';
import About from './components/About';
import Engineering from './components/Engineering';
import Projects from './components/Projects';
import Research from './components/Research';
import Achievements from './components/Achievements';
import Contact from './components/Contact';

const ThreeBackground = lazy(() => import('./components/three/ThreeBackground'));

export default function App() {
  const [booted, setBooted] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [recruiterOpen, setRecruiterOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [xray, setXray] = useState(false);
  const [projectRoute, setProjectRoute] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2400);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('xray-mode', xray);
    return () => document.body.classList.remove('xray-mode');
  }, [xray]);

  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      const isTyping = tag === 'input' || tag === 'textarea' || e.target?.isContentEditable;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((open) => !open);
        return;
      }

      if (e.key === 'Escape') {
        setRecruiterOpen(false);
        return;
      }

      if (isTyping || e.ctrlKey || e.metaKey || e.altKey) return;

      const k = e.key.toLowerCase();
      if (k === 'x') {
        setXray((prev) => {
          showToast(prev ? 'X-Ray mode disabled' : 'X-Ray blueprint mode enabled');
          return !prev;
        });
      } else if (k === 'r') {
        setRecruiterOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showToast]);

  return (
    <MotionConfig reducedMotion="user">
      {!booted && <BootScreen onDone={() => setBooted(true)} />}
      <Suspense fallback={null}>
        <ThreeBackground />
      </Suspense>
      <CustomCursor />

      <div id="app-root">
        <OSNav
          activeRouteOverride={projectRoute}
          xray={xray}
          onToggleXray={() => {
            setXray((prev) => {
              showToast(prev ? 'X-Ray mode disabled' : 'X-Ray blueprint mode enabled');
              return !prev;
            });
          }}
          onOpenRecruiter={() => setRecruiterOpen(true)}
          onOpenPalette={() => setPaletteOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main>
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <About />
          <Engineering />
          <Projects onRouteChange={setProjectRoute} />
          <Research />
          <Achievements />
          <Contact
            onOpenResume={() => setResumeOpen(true)}
            onToast={showToast}
          />
        </main>

        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onOpenResume={() => setResumeOpen(true)}
          onToast={showToast}
        />

        <RecruiterMode
          open={recruiterOpen}
          onClose={() => setRecruiterOpen(false)}
          onOpenResume={() => setResumeOpen(true)}
        />

        <ResumeModal
          open={resumeOpen}
          onClose={() => setResumeOpen(false)}
        />

        <AnimatePresence>
          {toast && (
            <motion.div
              className="no-print"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              style={{
                position: 'fixed',
                bottom: '24px',
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 700,
                padding: '9px 16px',
                background: '#0d1015',
                border: '1px solid #b8ff38',
                color: '#b8ff38',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
              role="status"
              aria-live="polite"
            >
              ● {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
=======
import { Suspense, lazy } from 'react';
import './styles/globals.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import CP from './components/CP';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ThreeBackground from './components/three/ThreeBackground';

export default function App() {
  return (
    <>
      <ThreeBackground />
      <div id="app-root">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <CP />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </>
>>>>>>> 6fee0f44cbd8057e8fa735cf4e46d8db5fb681ae
  );
}
