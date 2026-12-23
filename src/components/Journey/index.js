import React from 'react';
import Link from '@docusaurus/Link';
import {PARTS} from '@site/src/data/journey';

/**
 * A six-segment strip: the parts of the guide in the order an organisation meets them,
 * coloured from cool (start) to warm (finish). The current part is full strength,
 * earlier parts are part-filled, later parts are faint.
 * Props: place = {kind: 'start' | 'part' | 'reference', part?}
 */
export default function Journey({place}) {
  const current = place.kind === 'part' ? place.part.n : 0;
  const label =
    place.kind === 'part'
      ? <><strong>Part {current} of 6</strong><span className="journey__title">{place.part.title}</span></>
      : place.kind === 'start'
        ? <><strong>Start</strong><span className="journey__title">Read this before Part 1</span></>
        : <><strong>Reference</strong><span className="journey__title">Look-ups that apply across all six parts</span></>;
  return (
    <nav className={place.kind === 'part' ? 'journey' : 'journey journey--neutral'} aria-label="Where this page sits in the guide">
      <div className="journey__label" style={{'--part-color': `var(--part-${current})`}}>{label}</div>
      <ol className="journey__steps">
        {PARTS.map((p) => (
          <li
            key={p.n}
            className={p.n === current ? 'is-current' : p.n < current ? 'is-done' : undefined}
            style={{'--seg': `var(--part-${p.n})`}}
          >
            <Link to={p.to} aria-label={`Part ${p.n}: ${p.title}`} aria-current={p.n === current ? 'step' : undefined} title={`Part ${p.n}: ${p.title}`} />
          </li>
        ))}
      </ol>
      <ol className="journey__names" aria-hidden="true">
        {PARTS.map((p) => <li key={p.n} className={p.n === current ? 'is-current' : undefined}>{p.n}. {p.title}</li>)}
      </ol>
    </nav>
  );
}
