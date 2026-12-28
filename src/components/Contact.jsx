import { useState } from 'react';
import { motion } from 'framer-motion';
<<<<<<< HEAD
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
=======
import { Mail, Phone, ExternalLink, Send, MapPin } from 'lucide-react';
import GithubIcon from './icons/GithubIcon';
import { personal } from '../data/resumeData';
import styles from './Contact.module.css';

const CARDS = [
  {
    icon: <GithubIcon size={26} />,
    label: 'GitHub',
    value: '@ayush748',
    sub: '41+ Repositories',
    url: personal.github,
    color: '#fff',
    bg: 'rgba(255,255,255,0.06)',
    border: 'rgba(255,255,255,0.12)',
  },
  {
    icon: '💛',
    label: 'LeetCode',
    value: '@ayushpro_547',
    sub: '1000+ Problems · Rating 1625',
    url: personal.leetcode,
    color: '#ffb800',
    bg: 'rgba(255,184,0,0.08)',
    border: 'rgba(255,184,0,0.25)',
  },
  {
    icon: '⭐',
    label: 'CodeChef',
    value: 'iamayush522',
    sub: '3★ · Rating 1643',
    url: personal.codechef,
    color: '#f5a623',
    bg: 'rgba(245,166,35,0.08)',
    border: 'rgba(245,166,35,0.25)',
  },
  {
    icon: '💙',
    label: 'Codeforces',
    value: 'at0234427',
    sub: 'Pupil · Max 1257',
    url: personal.codeforces,
    color: '#6b9cf5',
    bg: 'rgba(107,156,245,0.08)',
    border: 'rgba(107,156,245,0.25)',
  },
  {
    icon: <Mail size={26} />,
    label: 'Email',
    value: personal.email,
    sub: 'Available for opportunities',
    url: `mailto:${personal.email}`,
    color: '#00d4ff',
    bg: 'rgba(0,212,255,0.08)',
    border: 'rgba(0,212,255,0.25)',
    highlight: true,
  },

];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    const mailto = `mailto:${personal.email}?subject=Portfolio Contact from ${form.name}&body=${encodeURIComponent(form.message)}%0A%0AFrom: ${form.email}`;
    window.open(mailto);
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <motion.span className="section-tag" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            Get In Touch
          </motion.span>
          <motion.h2 className="section-title" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            Let's Build Something Great
          </motion.h2>
          <motion.p className="section-sub" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            Open to full-time roles, internships, freelance & collaborations
          </motion.p>
        </div>

        <div className={styles.layout}>
          {/* Left — Contact Cards */}
          <motion.div
            className={styles.cards}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {CARDS.map((card, i) => (
              <motion.a
                key={card.label}
                href={card.url}
                target={card.url.startsWith('mailto') || card.url.startsWith('tel') ? '_self' : '_blank'}
                rel="noopener noreferrer"
                className={`${styles.contactCard} ${card.highlight ? styles.highlighted : ''}`}
                style={{ '--c': card.color, '--bg': card.bg, '--b': card.border }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ x: 6, borderColor: card.color }}
              >
                <div className={styles.ccIcon} style={{ color: card.color, background: card.bg, border: `1px solid ${card.border}` }}>
                  {typeof card.icon === 'string' ? card.icon : card.icon}
                </div>
                <div className={styles.ccContent}>
                  <div className={styles.ccLabel}>{card.label}</div>
                  <div className={styles.ccValue} style={{ color: card.color }}>{card.value}</div>
                  <div className={styles.ccSub}>{card.sub}</div>
                </div>
                <ExternalLink size={14} className={styles.ccArrow} style={{ color: card.color }} />
              </motion.a>
            ))}
          </motion.div>

          {/* Right — Quick Message */}
          <motion.div
            className={styles.formWrap}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className={`glass-card ${styles.formCard}`}>
              <div className={styles.formHeader}>
                <h3>Send a Message</h3>
                <div className={styles.formLocation}><MapPin size={13}/> Mohali, Punjab, India</div>
              </div>
              <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.field}>
                  <label>Your Name</label>
                  <input
                    name="name" value={form.name} onChange={handleChange}
                    placeholder="John Doe" required className={styles.input}
                  />
                </div>
                <div className={styles.field}>
                  <label>Your Email</label>
                  <input
                    type="email" name="email" value={form.email} onChange={handleChange}
                    placeholder="john@example.com" required className={styles.input}
                  />
                </div>
                <div className={styles.field}>
                  <label>Message</label>
                  <textarea
                    name="message" value={form.message} onChange={handleChange}
                    placeholder="Hi Ayush, I'd love to connect about..." required
                    rows={5} className={`${styles.input} ${styles.textarea}`}
                  />
                </div>
                <motion.button
                  type="submit"
                  className={`btn-primary ${styles.submitBtn}`}
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  {sent ? '✅ Message Sent!' : <><Send size={15} /> Send Message</>}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
>>>>>>> 6fee0f44cbd8057e8fa735cf4e46d8db5fb681ae
      </div>
    </section>
  );
}
