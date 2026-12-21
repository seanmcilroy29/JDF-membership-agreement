import React, {useMemo, useState} from 'react';
import Link from '@docusaurus/Link';
import REQUESTS from '@site/src/data/requests';
import styles from './styles.module.css';

const LABEL = {no: 'No', yes: 'Yes', check: 'Check first'};

/**
 * Pick or search for the request an organisation has made, and see the standard answer.
 * Props: compact (home page: shorter list, no search)
 */
export default function RequestChecker({compact = false}) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(null);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? REQUESTS.filter((r) => `${r.q} ${r.answer} ${r.ref}`.toLowerCase().includes(q))
      : REQUESTS;
    return compact ? list.slice(0, 6) : list;
  }, [query, compact]);

  return (
    <div className={styles.checker}>
      {!compact && (
        <input
          className={styles.search}
          type="search"
          placeholder="Search requests, e.g. side letter, patent, logo, payment"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search requests"
        />
      )}
      <ul className={styles.list}>
        {shown.map((r) => {
          const isOpen = open === r.id;
          return (
            <li key={r.id} className={isOpen ? styles.open : undefined}>
              <button type="button" className={styles.q} onClick={() => setOpen(isOpen ? null : r.id)} aria-expanded={isOpen}>
                <span className={`${styles.verdict} ${styles[r.verdict]}`}>{LABEL[r.verdict]}</span>
                <span className={styles.qtext}>{r.q}</span>
                <span className={styles.chev} aria-hidden="true" />
              </button>
              {isOpen && (
                <div className={styles.a}>
                  <p>{r.answer}</p>
                  <p><strong>What to do: </strong>{r.action}</p>
                  <p className={styles.meta}>
                    <span className={styles.ref}>{r.ref}</span>
                    <Link to={r.link}>Read the detail →</Link>
                    {r.email && <Link to={r.email}>✉ Standard reply</Link>}
                  </p>
                </div>
              )}
            </li>
          );
        })}
        {shown.length === 0 && <li className={styles.none}>Nothing matches. Try another word, or check the <Link to="/docs/reference/faq">FAQ</Link>.</li>}
      </ul>
      {compact && <Link className={styles.more} to="/docs/reference/request-checker">See all {REQUESTS.length} requests →</Link>}
    </div>
  );
}
