import { motion } from 'framer-motion';
import { personal } from '../data/resumeData';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className={styles.logo}>&lt;AT/&gt;</div>
          <p className={styles.text}>
            Designed & Built by <strong>Ayush Tiwari</strong> with ❤️ React & Three.js
          </p>
          <div className={styles.links}>
            {[
              { label: 'GitHub', url: personal.github },
              { label: 'LeetCode', url: personal.leetcode },
              { label: 'CodeChef', url: personal.codechef },
              { label: 'Codeforces', url: personal.codeforces },
            ].map(l => (
              <motion.a
                key={l.label}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
                whileHover={{ y: -2, color: '#00d4ff' }}
              >
                {l.label}
              </motion.a>
            ))}
          </div>
          <p className={styles.copy}>© 2026 Ayush Tiwari. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  );
}
