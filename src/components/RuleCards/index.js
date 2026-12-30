import React, {useCallback, useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {RULES} from '@site/src/data/rules';
import styles from './styles.module.css';

/** Eight rule cards. Click one to open its detail in a centred card; left/right moves between rules.
 *  A link to /#rule-3 opens that rule directly. */
export default function RuleCards() {
  const [active, setActive] = useState(null);
  const [mounted, setMounted] = useState(false);
  const last = useRef(null);
  const total = RULES.length;

  const fromHash = useCallback(() => {
    const m = /^#rule-(\d)$/.exec(window.location.hash);
    setActive(m ? Number(m[1]) : null);
  }, []);
  useEffect(() => { setMounted(true); fromHash(); window.addEventListener('hashchange', fromHash); return () => window.removeEventListener('hashchange', fromHash); }, [fromHash]);

  const close = useCallback(() => {
    setActive(null);
    if (/^#rule-/.test(window.location.hash)) window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#rules`);
    last.current?.focus?.();
  }, []);
  const go = (d) => setActive((n) => Math.min(total, Math.max(1, n + d)));

  useEffect(() => {
    if (!active) return undefined;
    const key = (e) => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    document.addEventListener('keydown', key);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', key); document.body.style.overflow = prev; };
  }, [active, close]);

  const cur = RULES.find((r) => r.n === active);

  return (
    <>
      <ol className={styles.rules}>
        {RULES.map((r) => (
          <li key={r.n} id={`rule-${r.n}`} className={r.n === 1 ? styles.first : undefined}>
            <button type="button" aria-haspopup="dialog" onClick={(e) => { last.current = e.currentTarget; setActive(r.n); }}>
              <span className={styles.num}>{r.n}</span>
              <span>
                <strong>{r.title}</strong>
                <span className={styles.text}>{r.short}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
      {cur && mounted && createPortal(
        <div className={styles.backdrop} onClick={close} role="presentation">
          <button type="button" className={clsx(styles.arrow)} disabled={cur.n === 1} aria-label="Previous rule" onClick={(e) => { e.stopPropagation(); go(-1); }}>‹</button>
          <div className={clsx(styles.modal, cur.n === 1 && styles.modalFirst)} role="dialog" aria-modal="true" aria-label={`Rule ${cur.n}: ${cur.title}`} onClick={(e) => e.stopPropagation()}>
            <button type="button" className={styles.close} aria-label="Close" onClick={close} autoFocus>×</button>
            <div className={styles.head}>
              <span className={clsx(styles.num, styles.big)}>{cur.n}</span>
              <div>
                <h3>{cur.title}</h3>
                <p className={styles.meta}>Rule {cur.n} of {total}</p>
              </div>
            </div>
            <ul className={styles.must}>
              {cur.must.map((m) => (
                <li key={m.text}>
                  <span>{m.text}</span>
                  <span className={clsx(styles.tag, m.ref === 'Practice' && styles.practice)}>{m.ref}</span>
                </li>
              ))}
            </ul>
            {cur.watch && (
              <div className={styles.watch}>
                <strong>Watch out for</strong>
                <ul>{cur.watch.map((w) => <li key={w}>{w}</li>)}</ul>
              </div>
            )}
            {cur.why && <p className={styles.why}>{cur.why}</p>}
            {cur.quote && <blockquote>{cur.quote}</blockquote>}
            <div className={styles.links}>
              {cur.links.map((l) => (
                <Link key={l.to} to={l.to} target="_blank" rel="noopener noreferrer">{l.label} →</Link>
              ))}
            </div>
            <p className={styles.hint}>← → to move · Esc or click outside to close</p>
          </div>
          <button type="button" className={clsx(styles.arrow)} disabled={cur.n === total} aria-label="Next rule" onClick={(e) => { e.stopPropagation(); go(1); }}>›</button>
        </div>,
        document.body,
      )}
    </>
  );
}
