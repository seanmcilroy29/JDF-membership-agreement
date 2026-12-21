import React from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

/**
 * The "at a glance" panel at the top of every process page.
 * Props: who, when, goal, steps[{text, email?: {label, to}}], next?: {label, to}, trouble?: string[]
 */
export default function QuickGuide({who, when, goal, steps, next, trouble}) {
  return (
    <div className={styles.guide}>
      <div className={styles.meta}>
        <div><span className={styles.k}>Who</span><span className={styles.v}>{who}</span></div>
        <div><span className={styles.k}>When</span><span className={styles.v}>{when}</span></div>
        <div className={styles.goal}><span className={styles.k}>Goal</span><span className={styles.v}>{goal}</span></div>
      </div>
      <ol className={styles.steps}>
        {steps.map((s, i) => (
          <li key={s.text}>
            <span className={styles.n}>{i + 1}</span>
            <span className={styles.t}>
              {s.text}
              {s.email && (
                <Link className={styles.email} to={s.email.to} target="_blank" rel="noopener noreferrer">✉ {s.email.label}</Link>
              )}
            </span>
          </li>
        ))}
      </ol>
      {trouble && trouble.length > 0 && (
        <div className={styles.trouble}>
          <strong>If it goes wrong</strong>
          <ul>{trouble.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      )}
      {next && (
        <Link className={styles.next} to={next.to}>Next: {next.label} →</Link>
      )}
    </div>
  );
}
