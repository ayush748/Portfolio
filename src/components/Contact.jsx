import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Copy,
  Check,
  Mail,
  Phone,
  MapPin,
  FileText,
  ArrowUpRight,
} from 'lucide-react';
import GithubIcon from './icons/GithubIcon';
import LinkedinIcon from './icons/LinkedinIcon';
import MagneticButton from './MagneticButton';
import { personal } from '../data/resumeData';
import styles from './Contact.module.css';

export default function Contact({ onOpenResume, onToast }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      onToast?.('Email copied to clipboard');
      setTimeout(() => setCopied(false), 2200);
    } catch {
      onToast?.(personal.email);
    }
  };

  return (
    <section
      id="contact"
      className={`os-section ${styles.section}`}
      data-xray="Contact.jsx // direct mailto + copy email (no fake 200 OK)"
    >
      <div className="os-container">
        <div className="section-meta">
          <span className="section-index">06 // CONTACT</span>
          <span>INITIATE CONVERSATION</span>
        </div>

        <motion.div
          className={styles.heroBlock}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className={styles.headline}>
            Have an interesting problem?
            <br />
            <span className="accent-lime">Let&apos;s engineer a solution.</span>
          </h2>

          <div className={styles.emailRow}>
            <a href={`mailto:${personal.email}`} className={styles.emailLink}>
              {personal.email}
            </a>
            <button
              type="button"
              className={styles.copyBtn}
              onClick={handleCopy}
              aria-label="Copy email address"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <div className={styles.actions}>
            <MagneticButton href={`mailto:${personal.email}`} className="btn-lime">
              <Mail size={14} />
              Send Email
            </MagneticButton>
            <MagneticButton
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wire"
            >
              <LinkedinIcon size={14} />
              LinkedIn
              <ArrowUpRight size={13} />
            </MagneticButton>
            <MagneticButton
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wire"
            >
              <GithubIcon size={14} />
              GitHub
              <ArrowUpRight size={13} />
            </MagneticButton>
            <MagneticButton className="btn-wire" onClick={onOpenResume}>
              <FileText size={14} />
              Resume
            </MagneticButton>
          </div>
        </motion.div>

        <div className={styles.metaBar}>
          <div className={styles.metaCell}>
            <Phone size={13} className="accent-lime" />
            <span>{personal.phone}</span>
          </div>
          <div className={styles.metaCell}>
            <MapPin size={13} className="accent-lime" />
            <span>{personal.location}</span>
          </div>
          <div className={styles.metaCell}>
            <span className={styles.signalLine} />
            <span>{personal.osName} {personal.version}</span>
          </div>
        </div>

        <footer className={styles.footer}>
          <span>© {new Date().getFullYear()} {personal.name}</span>
          <span className="mono" style={{ color: 'var(--text-muted)' }}>
            ENGINEERED WITH REACT · THREE.JS · FRAMER MOTION
          </span>
        </footer>
      </div>
    </section>
  );
}
