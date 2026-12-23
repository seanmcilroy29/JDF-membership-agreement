import React, {useEffect} from 'react';
import {useLocation} from '@docusaurus/router';
import Admonition from '@theme/Admonition';
import Content from '@theme-original/DocItem/Content';
import Journey from '@site/src/components/Journey';
import {placeInJourney} from '@site/src/data/journey';

function toPlain(node) {
  if (node.tagName === 'UL' || node.tagName === 'OL') {
    return Array.from(node.children).map((li) => `- ${toPlain(li)}`).join('\n');
  }
  const clone = node.cloneNode(true);
  clone.querySelectorAll('a').forEach((a) => {
    const text = a.textContent.trim();
    const href = a.getAttribute('href') || '';
    a.replaceWith(/^https?:/.test(href) && text !== href ? `${text} (${href})` : text);
  });
  return clone.textContent.trim();
}

async function copy(html, text, button) {
  const original = button.dataset.label;
  try {
    if (html && navigator.clipboard && window.ClipboardItem) {
      await navigator.clipboard.write([
        new ClipboardItem({
          'text/html': new Blob([html], {type: 'text/html'}),
          'text/plain': new Blob([text], {type: 'text/plain'}),
        }),
      ]);
    } else {
      await navigator.clipboard.writeText(text);
    }
    button.textContent = 'Copied ✓';
  } catch (e) {
    button.textContent = 'Copy failed. Select the text instead.';
  }
  setTimeout(() => { button.textContent = original; }, 2000);
}

function makeButton(label, onClick, primary) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = primary ? 'email-copy-btn email-copy-primary' : 'email-copy-btn';
  b.textContent = label;
  b.dataset.label = label;
  b.addEventListener('click', () => onClick(b));
  return b;
}

// Each email template (P0, A1, O1 ...) is a heading, a From/To line and a collapsed
// "Show the email" block. This adds Copy buttons under each one and opens the block
// when the page is reached through a link to that email.
function useEmailCopyButtons() {
  const {pathname, hash} = useLocation();
  useEffect(() => {
    if (!/\/docs\/emails(\/|$)/.test(pathname)) return undefined;
    const root = document.querySelector('.markdown');
    if (!root) return undefined;
    const added = [];
    try {
      Array.from(root.querySelectorAll('h2'))
        .filter((h) => /^[A-Z]\d+\./.test(h.textContent.trim()))
        .forEach((h) => {
          let details = null;
          for (let n = h.nextElementSibling; n && n.tagName !== 'H2'; n = n.nextElementSibling) {
            if (n.tagName === 'DETAILS') { details = n; break; }
          }
          if (!details) return;
          const holder = details.querySelector('[class*="collapsibleContent"]') || details;
          const nodes = Array.from(holder.children).filter((n) => n.tagName !== 'SUMMARY');
          const subjectIdx = nodes.findIndex((n) => /^Subject:/.test(n.textContent.trim()));
          if (subjectIdx < 0) return;
          const subject = nodes[subjectIdx].textContent.replace(/^Subject:\s*/, '').trim();
          const bodyNodes = nodes.slice(subjectIdx + 1);
          const body = bodyNodes.map(toPlain).join('\n\n');
          const html = bodyNodes.map((n) => n.outerHTML).join('');

          const bar = document.createElement('div');
          bar.className = 'email-copy-bar';
          bar.append(
            makeButton('Copy email', (b) => copy(html, `Subject: ${subject}\n\n${body}`, b), true),
            makeButton('Copy subject', (b) => copy(null, subject, b), false),
          );
          details.after(bar);
          added.push(bar);

          if (hash && hash.slice(1) === h.id && !details.open) {
            const summary = details.querySelector('summary');
            if (summary) summary.click();
          }
        });
    } catch (e) {
      // Copy buttons are a convenience. Never break the page.
    }
    return () => added.forEach((n) => n.remove());
  }, [pathname, hash]);
}

// This guide is a draft. The banner is injected above every page, rather than
// written into each file, so it can be removed in one place once the guide is approved.
export default function ContentWrapper(props) {
  useEmailCopyButtons();
  const {pathname} = useLocation();
  const place = placeInJourney(pathname);
  const n = place.kind === 'part' ? place.part.n : 0;
  return (
    <div style={{'--part-color': `var(--part-${n})`}}>
      <Journey place={place} />
      <Admonition type="caution" title="Draft staff guidance, not legal advice. The signed agreement governs. Items marked TO CONFIRM are not yet agreed." />
      <Content {...props} />
    </div>
  );
}
