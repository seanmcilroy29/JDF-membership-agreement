// Cross-links defined terms to the page that explains them.
//
// For each docs page, the first occurrence of each term in ordinary prose (paragraphs, list items,
// table cells) becomes a link to the page that covers it. It never links:
//   - inside headings, existing links, code, or <summary> elements;
//   - on the page the link would point to;
//   - on the Standard replies pages (their text is copied into emails) or the glossary.
// Targets are doc paths relative to /docs, without extension. Broken targets fail the build
// (Docusaurus validates the generated .md links).
//
// To add a term, add a row to TERMS. Longer phrases go first so they win over shorter ones.

const path = require('path');

const TERMS = [
  [/\bExclusion Notices?\b/, 'ip/patent-exclusions'],
  [/\bpatent exclusions?\b/i, 'ip/patent-exclusions'],
  [/\bNecessary Claims\b/, 'ip/patent-modes'],
  [/\bEssential Claims\b/, 'ip/patent-modes'],
  [/\bGranted Claims\b/, 'ip/patent-modes'],
  [/\bRAND-RF\b/, 'ip/patent-modes'],
  [/\bCommunity Specification (?:mode|Mode)\b/, 'working-groups/specification-modes'],
  [/\bTraditional (?:mode|Mode)\b/, 'working-groups/specification-modes'],
  [/\bDraft Deliverables?\b/, 'working-groups/deliverable-lifecycle'],
  [/\bApproved Deliverables?\b/, 'working-groups/deliverable-lifecycle'],
  [/\bSupermajority Vote\b/, 'governance/decision-making'],
  [/\bSteering Committee\b/, 'governance/steering-committee'],
  [/\bChairperson\b/, 'governance/steering-committee'],
  [/\bAffiliates?\b/, 'joining/who-can-join'],
  [/\bProject Sponsorship Agreement\b/, 'fees/sponsorship'],
  [/\bDirected Fund\b/, 'fees/sponsorship'],
  [/\bNon-Member Agreement\b/, 'working-groups/non-members'],
  [/\bmembership levels?\b/i, 'joining/membership-levels'],
  [/\bWorking Group Charters?\b/, 'working-groups/charters-and-joining'],
  [/\bJoin(?:ed|s)?\b/, 'working-groups/charters-and-joining'],
  [/\bContributions?\b/, 'ip/contributions'],
  [/\bDeveloper Certificate of Origin\b/, 'ip/code-and-data'],
  [/\bcopyright mode\b/i, 'ip/copyright'],
  [/\bpatent modes?\b/i, 'ip/patent-modes'],
];

const SKIP_TYPES = new Set(['heading', 'link', 'linkReference', 'inlineCode', 'code', 'html', 'definition', 'image']);
const SKIP_JSX = new Set(['summary', 'Requirements', 'Checklist', 'Glossary', 'RequestChecker']);

function plugin() {
  return (tree, file) => {
    const filePath = (file.path || '').replace(/\\/g, '/');
    const m = /\/docs\/(.+)\.mdx?$/.exec(filePath);
    if (!m) return;
    const self = m[1].replace(/\/index$/, '/index');
    if (self.startsWith('emails/') || self === 'reference/glossary') return;
    const fromDir = path.posix.dirname(filePath);
    const docsRoot = filePath.slice(0, filePath.indexOf('/docs/') + 6);
    const used = new Set();

    const targetHref = (target) => {
      const rel = path.posix.relative(fromDir, `${docsRoot}${target}.md`);
      return rel.startsWith('.') ? rel : `./${rel}`;
    };

    const visit = (node, parent) => {
      if (!node || SKIP_TYPES.has(node.type)) return;
      if ((node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement') && SKIP_JSX.has(node.name)) return;
      if (node.type === 'text' && parent) {
        const replaced = linkText(node);
        if (replaced) {
          const i = parent.children.indexOf(node);
          parent.children.splice(i, 1, ...replaced);
        }
        return;
      }
      if (node.children) {
        // iterate over a copy: children may be replaced while walking
        for (const child of [...node.children]) visit(child, node);
      }
    };

    const linkText = (node) => {
      const text = node.value;
      let best = null;
      for (const [re, target] of TERMS) {
        if (used.has(re.source) || target === self) continue;
        const match = re.exec(text);
        if (match && (!best || match.index < best.index)) best = {index: match.index, text: match[0], target, re};
      }
      if (!best) return null;
      used.add(best.re.source);
      const before = text.slice(0, best.index);
      const after = text.slice(best.index + best.text.length);
      const out = [];
      if (before) out.push({type: 'text', value: before});
      out.push({type: 'link', url: targetHref(best.target), title: null, children: [{type: 'text', value: best.text}]});
      if (after) {
        const rest = {type: 'text', value: after};
        const more = linkText(rest);
        if (more) out.push(...more); else out.push(rest);
      }
      return out;
    };

    visit(tree, null);
  };
}

module.exports = plugin;
