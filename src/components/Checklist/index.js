import React, {useEffect, useState} from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

/**
 * A tick list that remembers its state in this browser only.
 * Props: id (unique key), title, items[{text, email?: {label, to}}]
 */
export default function Checklist({id, title, items}) {
  const key = `jdf-checklist-${id}`;
  const [done, setDone] = useState([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(key) || '[]');
      if (Array.isArray(saved)) setDone(saved);
    } catch (e) {
      // Storage unavailable. The list still works for this visit.
    }
  }, [key]);

  const save = (next) => {
    setDone(next);
    try {
      window.localStorage.setItem(key, JSON.stringify(next));
    } catch (e) {
      // Ignore. Ticks are kept in memory only.
    }
  };
  const toggle = (i) => save(done.includes(i) ? done.filter((d) => d !== i) : [...done, i]);
  const count = done.filter((i) => i < items.length).length;

  return (
    <div className={styles.list}>
      <div className={styles.head}>
        <strong>{title}</strong>
        <span className={styles.count}>{count} of {items.length} done</span>
        <button type="button" className={styles.reset} onClick={() => save([])}>Start again</button>
      </div>
      <div className={styles.bar}><span style={{width: `${(count / items.length) * 100}%`}} /></div>
      <ul>
        {items.map((item, i) => (
          <li key={item.text} className={done.includes(i) ? styles.done : undefined}>
            <label>
              <input type="checkbox" checked={done.includes(i)} onChange={() => toggle(i)} />
              <span>{item.text}</span>
            </label>
            {item.email && <Link className={styles.email} to={item.email.to} target="_blank" rel="noopener noreferrer">✉ {item.email.label}</Link>}
          </li>
        ))}
      </ul>
      <p className={styles.note}>Ticks are saved in this browser only. Use "Start again" for the next organisation.</p>
    </div>
  );
}
