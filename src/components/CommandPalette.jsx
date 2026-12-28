import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  ArrowRight,
  ExternalLink,
  Copy,
  FileText,
  X,
} from 'lucide-react';
import { navSections, projects, personal } from '../data/resumeData';
import styles from './CommandPalette.module.css';

export default function CommandPalette({ open, onClose, onOpenResume, onToast }) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const inputRef = useRef(null);

  const items = useMemo(() => {
    const navItems = navSections.map((s) => ({
      id: `nav-${s.id}`,
      group: 'Navigation',
      label: s.label,
      meta: `SECTION ${s.code}`,
      icon: 'arrow',
      action: () => {
        document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      },
    }));

    const projectItems = projects.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: p.shortTitle,
      meta: p.category,
      icon: p.live ? 'ext' : 'arrow',
      action: () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (p.live) {
          window.open(p.live, '_blank', 'noopener,noreferrer');
        }
      },
    }));

    const actionItems = [
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'View / Download Resume',
        meta: 'PDF / PRINT',
        icon: 'file',
        action: () => onOpenResume(),
      },
      {
        id: 'act-email',
        group: 'Actions',
        label: `Copy Email (${personal.email})`,
        meta: 'CLIPBOARD',
        icon: 'copy',
        action: () => {
          navigator.clipboard?.writeText(personal.email);
          onToast('Email copied to clipboard');
        },
      },
      {
        id: 'act-github',
        group: 'External',
        label: 'Open GitHub Profile',
        meta: 'github.com/ayush748',
        icon: 'ext',
        action: () => window.open(personal.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-linkedin',
        group: 'External',
        label: 'Open LinkedIn Profile',
        meta: 'linkedin.com/in/ayushtiwariknp',
        icon: 'ext',
        action: () => window.open(personal.linkedin, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-leetcode',
        group: 'External',
        label: 'Open LeetCode Profile',
        meta: 'leetcode.com/u/ayush20040201',
        icon: 'ext',
        action: () => window.open(personal.leetcode, '_blank', 'noopener,noreferrer'),
      },
    ];

    return [...navItems, ...actionItems, ...projectItems];
  }, [onOpenResume, onToast]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelected(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => {
    setSelected(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelected((s) => (filtered.length ? (s + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelected((s) => (filtered.length ? (s - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[selected]) {
        e.preventDefault();
        filtered[selected].action();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, selected, onClose]);

  const renderIcon = (kind) => {
    if (kind === 'ext') return <ExternalLink size={13} />;
    if (kind === 'copy') return <Copy size={13} />;
    if (kind === 'file') return <FileText size={13} />;
    return <ArrowRight size={13} />;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={`${styles.overlay} no-print`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
        >
          <motion.div
            className={styles.modal}
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Command Palette"
          >
            <div className={styles.inputRow}>
              <Search size={15} className={styles.searchIcon} />
              <input
                ref={inputRef}
                type="text"
                className={styles.input}
                placeholder="Type a command, section, or project..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button className={styles.closeBtn} onClick={onClose} aria-label="Close command palette">
                <X size={14} />
              </button>
            </div>

            <div className={styles.list}>
              {filtered.length === 0 ? (
                <div className={styles.empty}>No matching commands found.</div>
              ) : (
                filtered.map((item, idx) => (
                  <button
                    key={item.id}
                    className={`${styles.item} ${idx === selected ? styles.active : ''}`}
                    onMouseEnter={() => setSelected(idx)}
                    onClick={() => {
                      item.action();
                      onClose();
                    }}
                  >
                    <div className={styles.itemLeft}>
                      <span className={styles.itemGroup}>{item.group}</span>
                      <span className={styles.itemLabel}>{item.label}</span>
                    </div>
                    <div className={styles.itemRight}>
                      <span className={styles.itemMeta}>{item.meta}</span>
                      {renderIcon(item.icon)}
                    </div>
                  </button>
                ))
              )}
            </div>

            <div className={styles.footer}>
              <span>↑↓ Navigate</span>
              <span>↵ Execute</span>
              <span>Esc Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
