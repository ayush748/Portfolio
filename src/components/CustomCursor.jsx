import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.5 });

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    if (!mq.matches) return;
    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const onMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
      const target = e.target;
      setHovering(Boolean(target?.closest?.('a, button, input, [role="button"]')));
    };
    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div className="no-print" style={{ pointerEvents: 'none', position: 'fixed', inset: 0, zIndex: 9995 }}>
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
          width: hovering ? 4 : 5,
          height: hovering ? 4 : 5,
          background: '#b8ff38',
          borderRadius: '1px',
          opacity: visible ? 1 : 0,
        }}
      />
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          width: hovering ? 34 : 22,
          height: hovering ? 34 : 22,
          border: `1px solid ${hovering ? '#b8ff38' : 'rgba(255,255,255,0.28)'}`,
          borderRadius: hovering ? '50%' : '2px',
          opacity: visible ? 1 : 0,
          transition: 'width 0.18s ease, height 0.18s ease, border-radius 0.18s ease, border-color 0.18s ease',
        }}
      />
    </div>
  );
}
