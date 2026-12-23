// The guide follows the order in which an organisation meets the agreement package:
// join and sign, how the project is run, how work happens, what that work is licensed under,
// the legal terms that sit around it, and finally the fees.
// Each part has a colour that moves from cool (start) to warm (finish). The colours are
// defined in src/css/custom.css (--part-1 ... --part-6); this file is the single source for the order.

export const PARTS = [
  {n: 1, dir: 'joining', title: 'Joining and signing', text: 'The package, the fields, levels, eligibility, signatures.', to: '/docs/joining/document-package'},
  {n: 2, dir: 'governance', title: 'Governance', text: 'Steering Committee, Chairperson, decisions, term and withdrawal.', to: '/docs/governance/steering-committee'},
  {n: 3, dir: 'working-groups', title: 'Working groups', text: 'Charters, joining, specification modes, deliverables, non-members.', to: '/docs/working-groups/charters-and-joining'},
  {n: 4, dir: 'ip', title: 'Intellectual property', text: 'Contributions, copyright, patent modes, exclusions, code and data, licences and training.', to: '/docs/ip/overview'},
  {n: 5, dir: 'legal', title: 'Legal terms', text: 'Confidentiality, antitrust, export, marks, warranties, law.', to: '/docs/legal/confidentiality'},
  {n: 6, dir: 'fees', title: 'Fees and sponsorship', text: 'Project Sponsorship Agreement and the Directed Fund.', to: '/docs/fees/sponsorship'},
];

// Pages that sit outside the six parts.
const START = ['getting-started', 'golden-rules'];

/**
 * Where a docs pathname sits in the journey.
 * Returns {kind: 'start' | 'part' | 'reference', part?}.
 */
export function placeInJourney(pathname) {
  const m = /\/docs\/([^/]+)/.exec(pathname || '');
  const first = m ? m[1].replace(/\/$/, '') : '';
  if (START.includes(first)) return {kind: 'start'};
  const part = PARTS.find((p) => p.dir === first);
  if (part) return {kind: 'part', part};
  return {kind: 'reference'};
}
