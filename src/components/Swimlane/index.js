import React, {useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

/**
 * Interactive swimlane. Click a step to see who does what; filter by role or stage.
 * Props: lanes [{id,label}], stages [{id,label,color}], steps [{n,lane,stage,title,text,does[],output,to,toLabel}]
 * Compact mode (home page) hides the long text list.
 */
export default function Swimlane({lanes, stages, steps, compact = false}) {
  const [active, setActive] = useState(null);
  const [mounted, setMounted] = useState(false);
  const lastFocus = useRef(null);
  useEffect(() => setMounted(true), []);
  const [role, setRole] = useState(null);
  const [stage, setStage] = useState(null);
  const cols = steps.length;
  const laneIdx = (id) => lanes.findIndex((l) => l.id === id);
  const stageOf = (id) => stages.find((s) => s.id === id);
  const cur = steps.find((s) => s.n === active);
  const close = () => { setActive(null); lastFocus.current?.focus?.(); };
  const go = (d) => setActive((n) => Math.min(cols, Math.max(1, n + d)));
  useEffect(() => {
    if (!active) return undefined;
    const key = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', key);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', key); document.body.style.overflow = prev; };
  }, [active]);
  const dim = (s) => (role && s.lane !== role) || (stage && s.stage !== stage);

  const bands = [];
  steps.forEach((s) => {
    const last = bands[bands.length - 1];
    if (last && last.stage === s.stage) last.end = s.n;
    else bands.push({stage: s.stage, start: s.n, end: s.n});
  });

  const move = (e, n) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); document.getElementById(`sw-step-${Math.min(cols, n + 1)}`)?.focus(); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); document.getElementById(`sw-step-${Math.max(1, n - 1)}`)?.focus(); }
  };

  return (
    <div className={styles.figure}>
      <div className={styles.filters}>
        <span className={styles.filterLabel}>Show only</span>
        <div className={styles.chips} role="group" aria-label="Filter by role">
          <button type="button" className={clsx(styles.chip, !role && styles.on)} aria-pressed={!role} onClick={() => setRole(null)}>Everyone</button>
          {lanes.map((l) => (
            <button key={l.id} type="button" className={clsx(styles.chip, role === l.id && styles.on)} aria-pressed={role === l.id} onClick={() => setRole(role === l.id ? null : l.id)}>{l.label}</button>
          ))}
        </div>
        <div className={styles.chips} role="group" aria-label="Filter by stage">
          {stages.map((s) => (
            <button key={s.id} type="button" style={{'--c': s.color}} className={clsx(styles.chip, styles.stageChip, stage === s.id && styles.on)} aria-pressed={stage === s.id} onClick={() => setStage(stage === s.id ? null : s.id)}>{s.label}</button>
          ))}
        </div>
      </div>

      <div className={styles.scroll}>
        <div className={styles.grid} style={{'--cols': cols, '--rows': lanes.length}}>
          {bands.map((b) => {
            const st = stageOf(b.stage);
            return (
              <div key={b.stage + b.start} className={styles.band} style={{gridColumn: `${b.start + 1} / ${b.end + 2}`, gridRow: 1, '--c': st.color}}>{st.label}</div>
            );
          })}
          {lanes.map((l, i) => (
            <React.Fragment key={l.id}>
              <div className={clsx(styles.lane, role && role !== l.id && styles.dim)} style={{gridRow: i + 2}}>{l.label}</div>
              <div className={styles.laneLine} style={{gridRow: i + 2, gridColumn: `2 / ${cols + 2}`}} />
            </React.Fragment>
          ))}
          {steps.map((s) => (
            <button
              key={s.n}
              id={`sw-step-${s.n}`}
              type="button"
              aria-haspopup="dialog"
              onClick={(e) => { lastFocus.current = e.currentTarget; setActive(s.n); }}
              onKeyDown={(e) => move(e, s.n)}
              className={clsx(styles.step, dim(s) && styles.dim)}
              style={{gridColumn: s.n + 1, gridRow: laneIdx(s.lane) + 2, '--c': stageOf(s.stage).color}}
            >
              <span className={styles.n}>{s.n}</span>
              <span className={styles.t}>{s.title}</span>
            </button>
          ))}
        </div>
      </div>

      {cur && mounted && createPortal(
        <div className={styles.backdrop} onClick={close} role="presentation">
          <button type="button" className={clsx(styles.arrow, styles.arrowL)} disabled={cur.n === 1} aria-label="Previous step" onClick={(e) => { e.stopPropagation(); go(-1); }}>‹</button>
          <div className={styles.modal} role="dialog" aria-modal="true" aria-label={`Step ${cur.n}: ${cur.title}`} style={{'--c': stageOf(cur.stage).color}} onClick={(e) => e.stopPropagation()}>
            <button type="button" className={styles.close} aria-label="Close" onClick={close} autoFocus>×</button>
            <div className={styles.dHead}>
              <span className={styles.dn}>{cur.n}</span>
              <div>
                <h3 className={styles.dTitle}>{cur.title}</h3>
                <p className={styles.dMeta}><strong>{lanes[laneIdx(cur.lane)].label}</strong> · {stageOf(cur.stage).label} · step {cur.n} of {cols}</p>
              </div>
            </div>
            <p>{cur.text}</p>
            <ul>{cur.does.map((d) => <li key={d}>{d}</li>)}</ul>
            <p className={styles.out}><strong>Result:</strong> {cur.output}</p>
            <div className={styles.dNav}>
              <Link to={cur.to} target="_blank" rel="noopener noreferrer" className={styles.guideLink}>{cur.toLabel} →</Link>
              <span className={styles.hint}>← → to move · Esc or click outside to close</span>
            </div>
          </div>
          <button type="button" className={clsx(styles.arrow, styles.arrowR)} disabled={cur.n === cols} aria-label="Next step" onClick={(e) => { e.stopPropagation(); go(1); }}>›</button>
        </div>,
        document.body,
      )}
      {!compact && (
        <p className={styles.caption}>
          The agreement template only requires the signatures. The enrolment tool, who sends the envelope and how onboarding works are set by each project, so check yours with the project PM.
        </p>
      )}
    </div>
  );
}
