import React from 'react';
import styles from './styles.module.css';

/**
 * The "mandatory requirements" panel at the top of every subcategory page.
 * Props:
 *   title   heading, default "Mandatory requirements"
 *   summary one-line plain-English summary
 *   items   [{text, ref?, who?}]  ref = clause reference, who = who it applies to
 *   watch   optional ["things staff get wrong"]
 */
export default function Requirements({title = 'Mandatory requirements', summary, items, watch}) {
  return (
    <div className={styles.panel}>
      <div className={styles.head}>
        <span className={styles.badge}>Must</span>
        <strong>{title}</strong>
      </div>
      {summary && <p className={styles.summary}>{summary}</p>}
      <ol className={styles.items}>
        {items.map((item, i) => (
          <li key={item.text}>
            <span className={styles.n}>{i + 1}</span>
            <span className={styles.t}>
              {item.text}
              <span className={styles.tags}>
                {item.who && <span className={styles.who}>{item.who}</span>}
                {item.ref && <span className={styles.ref}>{item.ref}</span>}
              </span>
            </span>
          </li>
        ))}
      </ol>
      {watch && watch.length > 0 && (
        <div className={styles.watch}>
          <strong>Watch out for</strong>
          <ul>{watch.map((w) => <li key={w}>{w}</li>)}</ul>
        </div>
      )}
    </div>
  );
}
