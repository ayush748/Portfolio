import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import GithubIcon from './icons/GithubIcon';
import { personal } from '../data/resumeData';
import styles from './Navbar.module.css';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'CP', href: '#cp' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      // active section detection
      const sections = document.querySelectorAll('section[id]');
      sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 100 && window.scrollY < s.offsetTop + s.offsetHeight) {
          setActive('#' + s.id);
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        className={styles.navbar}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        style={{
          background: scrolled ? 'rgba(5,8,15,0.97)' : 'rgba(5,8,15,0.8)',
          boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.5)' : 'none',
        }}
      >
        <div className={styles.container}>
          {/* Logo */}
          <motion.a
            href="#hero"
            className={styles.logo}
            whileHover={{ scale: 1.05 }}
            onClick={e => { e.preventDefault(); handleNav('#hero'); }}
          >
            <span className={styles.bracket}>&lt;</span>AT<span className={styles.bracket}>/&gt;</span>
          </motion.a>

          {/* Desktop links */}
          <ul className={styles.links}>
            {links.map(link => (
              <li key={link.href}>
                <motion.a
                  href={link.href}
                  className={`${styles.link} ${active === link.href ? styles.linkActive : ''}`}
                  onClick={e => { e.preventDefault(); handleNav(link.href); }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {link.label}
                  {active === link.href && (
                    <motion.div className={styles.activeBar} layoutId="activeBar" />
                  )}
                </motion.a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className={styles.actions}>
            <motion.a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.cta}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <GithubIcon size={15} />
              GitHub
            </motion.a>
            <motion.button
              className={styles.menuBtn}
              onClick={() => setMobileOpen(v => !v)}
              whileTap={{ scale: 0.9 }}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className={styles.mobileMenu}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            {links.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                className={styles.mobileLink}
                onClick={e => { e.preventDefault(); handleNav(link.href); }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                {link.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
