import { useEffect, useRef, useState } from 'react';
import { personal } from '../data/resumeData';
import styles from './HeroTerminal.module.css';

const QUICK_CMDS = ['help', 'projects', 'skills', 'resume', 'contact', 'sudo hire-ayush'];

const INITIAL_HISTORY = [
  { type: 'sys', text: `${personal.osName} ${personal.version} — Interactive shell initialized.` },
  { type: 'sys', text: 'Type "help" or click a command below to inspect modules.' },
];

export default function HeroTerminal({ onOpenResume }) {
  const [history, setHistory] = useState(INITIAL_HISTORY);
  const [input, setInput] = useState('');
  const bodyRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [history]);

  const execute = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    const next = [...history, { type: 'cmd', text: raw.trim() }];

    if (cmd === 'clear') {
      setHistory(INITIAL_HISTORY);
      setInput('');
      return;
    }

    if (cmd === 'help') {
      next.push({
        type: 'out',
        text: 'commands: help | whoami | experience | skills | projects | research | achievements | resume | contact | sudo hire-ayush | goto <section> | clear',
      });
    } else if (cmd === 'sudo hire-ayush') {
      next.push({
        type: 'out',
        text: '[SUDO] Access granted.\nPreparing candidate dossier...\n• Role: Software Developer / Full Stack Engineer\n• Core: ASP.NET Core 8, Node.js, React, Next.js, SQL, DSA (1,242+ solved)\n• Contact: iamayush522@gmail.com | +91-6390747083\nScrolling to /contact...',
      });
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (cmd === 'resume') {
      next.push({ type: 'out', text: 'Opening resume viewer (Print / Save PDF)...' });
      onOpenResume?.();
    } else if (cmd === 'skills' || cmd === 'stack') {
      next.push({
        type: 'out',
        text: 'LANG: C++, C#, Java, JS, TS, Python, SQL\nBACK: ASP.NET Core 8, EF Core, Node, Express, Ocelot, JWT, RBAC\nFRONT: React, Next.js, Tailwind CSS\nDB: SQL Server, MySQL, MongoDB, Firebase, Convex\nOPS: Docker, Docker Compose, CI/CD, AWS, Vercel',
      });
    } else if (cmd === 'projects') {
      next.push({
        type: 'out',
        text: '01 ASP.NET Core Microservices E-Commerce [Flagship]\n02 Contest Compiler [Flagship · Live]\n03 StudyNotion LMS [Live]\n04 Smart Interview Platform [Live]\n05 CodeShare Platform [Live]\n06 TwinMind Live Suggestions [Live]',
      });
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (cmd === 'research') {
      next.push({
        type: 'out',
        text: 'ICI3T 2026 (ADROID Conference Series) — Co-author\nMobileNetV2 + Grad-CAM / LIME / SHAP (Apple Rust Disease)\nReported Accuracy: 98.67% | F1-Score: 98.56%',
      });
    } else if (cmd === 'achievements') {
      next.push({
        type: 'out',
        text: '1,242+ Questions Solved | 88 Contests | 930 Active Days | 197d Max Streak\nLeetCode: 1,674 (Max 1,682 · Knight) | CodeChef: 1,580 (Max 1,660) | Codeforces: 1,258 (Max 1,278 · Pupil)\n15 Awards · Super Elite Kargil Batch × 3 consecutive semesters\nSource: Codolio (manually maintained)',
      });
    } else if (cmd === 'contact') {
      next.push({
        type: 'out',
        text: `email: ${personal.email}\nphone: ${personal.phone}\ngithub: ${personal.github}\nlinkedin: ${personal.linkedin}`,
      });
    } else if (cmd.startsWith('goto ')) {
      const target = cmd.replace('goto ', '').trim();
      const el = document.getElementById(target);
      if (el) {
        next.push({ type: 'out', text: `navigating -> #${target}` });
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        next.push({ type: 'err', text: `unknown section "${target}". try: overview, about, engineering, projects, research, achievements, contact` });
      }
    } else {
      next.push({ type: 'err', text: `command not found: ${cmd}. type "help".` });
    }

    setHistory(next);
    setInput('');
  };

  return (
    <div className={styles.terminal}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <span className={styles.dotLime} />
          <span className={styles.title}>ayush@dev-env: ~/portfolio</span>
        </div>
        <span className={styles.shellTag}>ZSH · INTERACTIVE</span>
      </div>

      <div className={styles.body} ref={bodyRef}>
        {history.map((entry, idx) => (
          <div key={idx} className={`${styles.line} ${styles[entry.type]}`}>
            {entry.type === 'cmd' && <span className={styles.prompt}>❯</span>}
            <pre className={styles.text}>{entry.text}</pre>
          </div>
        ))}
      </div>

      <div className={styles.quickRow}>
        {QUICK_CMDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            className={styles.chip}
            onClick={() => execute(cmd)}
          >
            ./{cmd}
          </button>
        ))}
      </div>

      <form
        className={styles.inputRow}
        onSubmit={(e) => {
          e.preventDefault();
          execute(input);
        }}
      >
        <span className={styles.prompt}>❯</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="type 'help' and press enter..."
          className={styles.input}
          aria-label="Interactive terminal input"
          spellCheck={false}
          autoComplete="off"
        />
      </form>
    </div>
  );
}
