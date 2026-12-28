import { useState } from 'react';
import { AlertTriangle, RefreshCw, CreditCard, ShieldCheck } from 'lucide-react';
import styles from './SystemSimulators.module.css';

export function BreakSystemDemo() {
  const [userUp, setUserUp] = useState(true);
  const [productUp, setProductUp] = useState(true);
  const [queued, setQueued] = useState(0);
  const [logs, setLogs] = useState([
    { level: 'ok', text: 'Cluster ready: Ocelot Gateway → UserService (UP) · ProductService (UP)' },
  ]);

  const appendLog = (level, text) => {
    setLogs((prev) => [...prev.slice(-4), { level, text }]);
  };

  const toggleService = (svc) => {
    if (svc === 'user') {
      if (userUp) {
        setUserUp(false);
        setQueued((q) => q + 2);
        appendLog('warn', 'STOP UserService → Gateway returns 503. [Illustrative] Retry + 2 auth events queued.');
      } else {
        setUserUp(true);
        appendLog('ok', `RECOVER UserService → Replayed queued events (${queued}). Service healthy.`);
        setQueued(0);
      }
    } else {
      if (productUp) {
        setProductUp(false);
        setQueued((q) => q + 3);
        appendLog('warn', 'STOP ProductService → Checkout isolated. [Illustrative] 3 order events buffered.');
      } else {
        setProductUp(true);
        appendLog('ok', `RECOVER ProductService → Replayed queued events (${queued}). Catalog & orders restored.`);
        setQueued(0);
      }
    }
  };

  return (
    <div className={styles.box} data-xray="BreakSystemDemo // resilience simulator (simulation)">
      <div className={styles.header}>
        <div className={styles.headLeft}>
          <span className="sim-badge">Simulation</span>
          <strong className={styles.title}>Break My System</strong>
        </div>
        <span className={styles.queueTag}>QUEUED: {queued}</span>
      </div>

      <p className={styles.caption}>
        <strong>Real project:</strong> Ocelot API Gateway, isolated UserService &amp; ProductService,
        separate SQL Server DBs, Docker Compose, JWT/RBAC, Razorpay HMAC-SHA256 webhooks.{' '}
        <strong>Illustrative only:</strong> retry backoff &amp; event queue replay below.
      </p>

      <div className={styles.serviceRow}>
        <button
          type="button"
          className={`${styles.svcBtn} ${!userUp ? styles.svcDown : ''}`}
          onClick={() => toggleService('user')}
        >
          <span>{userUp ? <AlertTriangle size={13} /> : <RefreshCw size={13} />}</span>
          <span>UserService: {userUp ? 'UP' : 'DOWN'}</span>
          <span className={styles.actionHint}>{userUp ? 'Click to stop' : 'Click to recover'}</span>
        </button>

        <button
          type="button"
          className={`${styles.svcBtn} ${!productUp ? styles.svcDown : ''}`}
          onClick={() => toggleService('product')}
        >
          <span>{productUp ? <AlertTriangle size={13} /> : <RefreshCw size={13} />}</span>
          <span>ProductService: {productUp ? 'UP' : 'DOWN'}</span>
          <span className={styles.actionHint}>{productUp ? 'Click to stop' : 'Click to recover'}</span>
        </button>
      </div>

      <div className={styles.logBox} aria-live="polite">
        {logs.map((l, i) => (
          <div key={i} className={`${styles.logLine} ${l.level === 'warn' ? styles.logWarn : styles.logOk}`}>
            <span>{l.level === 'warn' ? '!' : '✓'}</span>
            <span>{l.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function IdempotencyDemo() {
  const [key, setKey] = useState('idem_ord_9f2a');
  const [processed, setProcessed] = useState(false);
  const [count, setCount] = useState(0);
  const [logs, setLogs] = useState([
    { level: 'ok', text: 'Ready. Double-click "Pay" to send two identical requests.' },
  ]);

  const firePayment = () => {
    const reqNum = count + 1;
    setCount(reqNum);
    if (!processed) {
      setProcessed(true);
      setLogs((prev) => [
        ...prev.slice(-3),
        { level: 'ok', text: `REQ #${reqNum} [${key}] → 200 OK · Payment processed once (order created).` },
      ]);
    } else {
      setLogs((prev) => [
        ...prev.slice(-3),
        { level: 'warn', text: `REQ #${reqNum} [${key}] → 200 OK · Duplicate safely ignored (no double charge).` },
      ]);
    }
  };

  const reset = () => {
    const nextSuffix = Math.random().toString(16).slice(2, 6);
    setKey(`idem_ord_${nextSuffix}`);
    setProcessed(false);
    setCount(0);
    setLogs([{ level: 'ok', text: 'New idempotency key generated. Ready to test again.' }]);
  };

  return (
    <div className={styles.box} data-xray="IdempotencyDemo // duplicate request guard (simulation)">
      <div className={styles.header}>
        <div className={styles.headLeft}>
          <span className="sim-badge">Simulation</span>
          <strong className={styles.title}>Double-Click Pay (Idempotency)</strong>
        </div>
        <span className={styles.keyTag}>KEY: {key}</span>
      </div>

      <p className={styles.caption}>
        Two identical payment requests carrying the same idempotency key arrive: only the first
        executes, and duplicates are safely deduplicated.
      </p>

      <div className={styles.payRow}>
        <button type="button" className="btn-lime" style={{ padding: '8px 14px', fontSize: '0.7rem' }} onClick={firePayment}>
          <CreditCard size={13} />
          Pay (Click Twice)
        </button>
        <button
          type="button"
          className="btn-wire"
          style={{ padding: '8px 14px', fontSize: '0.7rem' }}
          onClick={() => {
            firePayment();
            setTimeout(firePayment, 120);
          }}
        >
          <ShieldCheck size={13} />
          Fire Duplicate Pair
        </button>
        <button type="button" className={styles.resetMini} onClick={reset}>
          New Key
        </button>
      </div>

      <div className={styles.logBox} aria-live="polite">
        {logs.map((l, i) => (
          <div key={i} className={`${styles.logLine} ${l.level === 'warn' ? styles.logWarn : styles.logOk}`}>
            <span>{l.level === 'warn' ? '≡' : '✓'}</span>
            <span>{l.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
