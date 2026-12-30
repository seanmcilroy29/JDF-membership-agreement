// The eight rules that apply to every agreement. One source: the cards on the home page and the pop-up detail.
// `must` items follow the Must-panel pattern: text plus a clause (ref) or "Practice".

export const RULES = [
  {
    n: 1, title: 'The agreement is non-negotiable',
    short: 'Every member signs the same Membership Agreement Package, as is. No redlines, no amendments, whoever is asking.',
    must: [
      {text: 'Send the project’s standard package. The member signs it as is: no redlines, deletions, additions or alternative wording.', ref: 'v5.0.1 Background; v6.0 instructions'},
      {text: 'The terms change only when the project adopts a new JDF version, by Steering Committee Approval, for everyone at once.', ref: 'Project Charter §16'},
      {text: 'Do not forward a marked-up copy to anyone “for consideration”. That signals it might be accepted.', ref: 'Practice'},
    ],
    watch: ['“We are not asking for changes, just clarification”, followed by a marked-up PDF. Treat it as a request for changes.', '“Our policy requires our own paper.” The answer is still the JDF package.'],
    why: 'A JDF project is a shared legal umbrella. Every member has to be bound by identical terms, or the IP commitments, voting rights and obligations stop lining up. The JDF FAQ makes the same point: projects use the JDF agreements as published, as they would the Apache or Creative Commons licences.',
    quote: 'Please note that the membership agreement is non-negotiable and cannot be modified, altered or supplemented in any manner. All other organisations have signed it as is, and it will apply uniformly to all future members.',
    links: [{label: 'Standard reply R1', to: '/docs/emails#r1-request-to-change-the-agreement'}, {label: 'JDF FAQ', to: 'https://jointdevelopment.org/faq/'}],
  },
  {
    n: 2, title: 'No side letters',
    short: 'A letter that adds terms, representations or patent carve-outs is an amendment by another name. LF Legal does not sign them.',
    must: [
      {text: 'Do not sign, or ask the project to sign, any letter that adds terms, representations, warranties or carve-outs alongside the agreement.', ref: 'v5.0.1 Background; v6.0 instructions'},
      {text: 'Send requests for comfort letters to the JDF General Manager. LF Legal has consistently declined them.', ref: 'Practice'},
    ],
    why: 'LF Legal points instead to the Linux Foundation’s existing legal obligations: compliance with applicable law, its non-profit mission, its bylaws and its Code of Ethics. Do not draft a softer letter.',
    links: [{label: 'Standard reply R2', to: '/docs/emails#r2-request-for-a-side-letter'}, {label: 'Case 2', to: '/docs/reference/cases'}, {label: 'LF bylaws', to: 'https://www.linuxfoundation.org/legal/bylaws'}, {label: 'LF Code of Ethics', to: 'https://www.linuxfoundation.org/legal/code-of-ethics'}],
  },
  {
    n: 3, title: 'Same answer for everyone',
    short: 'What one organisation is told, every organisation is told. No special treatment for size, sector or urgency.',
    must: [
      {text: 'Give every organisation the same answer on fees, LF membership, free tiers, signing order, start dates and IP.', ref: 'Practice'},
      {text: 'If you are not sure of the standard answer, check the Request checker or ask before replying.', ref: 'Practice'},
    ],
    why: 'Steering Committee chairs notice inconsistency quickly, and it undermines the “non-negotiable” message.',
    links: [{label: 'Request checker', to: '/docs/reference/request-checker'}],
  },
  {
    n: 4, title: 'The right document and fields',
    short: 'The project’s own pre-filled package, current version, with the level, Fund Name and contracting entity completed.',
    must: [
      {text: 'Use the project’s own pre-filled package, in the version the project has adopted, not the blank JDF template.', ref: 'Practice'},
      {text: 'The member completes its Membership Level and signature block.', ref: 'Membership Agreement'},
      {text: 'The member’s legal entity name is the entity that will be bound. Its Affiliates are covered automatically.', ref: 'Project Charter §18.1'},
      {text: 'For funded levels, Fund Name and Sponsorship Level are completed.', ref: 'Sponsorship Agreement'},
    ],
    links: [{label: 'What you sign', to: '/docs/joining/what-you-sign'}, {label: 'The agreement package', to: '/docs/joining/document-package'}],
  },
  {
    n: 5, title: 'Right signatures in the right places',
    short: 'An authorised signatory for the member; the Project Chairperson and the LF signatory on their own pages. Check every page.',
    must: [
      {text: 'The member’s authorised signatory signs the Membership Agreement and, if sponsoring, the Project Sponsorship Agreement.', ref: 'Signature blocks'},
      {text: 'The Project Chairperson (or delegate) countersigns the Membership Agreement for the Project.', ref: 'Project Charter §3.2'},
      {text: 'A Linux Foundation signatory accepts the Sponsorship Agreement only. It does not sign the Membership Agreement page.', ref: 'Sponsorship Agreement'},
      {text: 'Check every signature page of the returned copy before recording the member as signed.', ref: 'Practice'},
    ],
    links: [{label: 'What you sign', to: '/docs/joining/what-you-sign'}, {label: 'Signing and countersigning', to: '/docs/joining/signing'}],
  },
  {
    n: 6, title: 'LF membership comes first',
    short: 'Steering and General sponsorship require a separate Linux Foundation membership. Check it at the start, not at signature.',
    must: [
      {text: 'Steering and General sponsorship requires a separate Linux Foundation membership.', ref: 'Membership Agreement §5; Sponsorship Agreement §1'},
      {text: 'Check the organisation’s LF status at the first conversation and say so early.', ref: 'Practice'},
    ],
    why: 'To confirm: whether Contributors that pay a fee also need LF membership. The template’s fee table lists a Contributor fee, but §5 only names Steering and General (open question Q2).',
    links: [{label: 'Fees and sponsorship', to: '/docs/fees/sponsorship'}, {label: 'Open question Q2', to: '/docs/reference/open-questions'}],
  },
  {
    n: 7, title: 'IP choices are already made',
    short: 'Copyright and patent modes are fixed in each Working Group Charter. Exclusions happen later, through the WG chair.',
    must: [
      {text: 'Each Working Group’s copyright licence and patent mode are fixed in its charter before work starts. A joining organisation accepts them; it does not choose them.', ref: 'WG Charter §2'},
      {text: 'The commitments begin when the organisation Joins a Working Group, not when it signs the Membership Agreement.', ref: 'Project Charter §18.6'},
      {text: 'Patent exclusions are a separate, later right of Working Group Participants, used through the WG chair.', ref: 'Appendix B'},
    ],
    links: [{label: 'Intellectual property', to: '/docs/ip/overview'}, {label: 'Patent exclusions', to: '/docs/ip/patent-exclusions'}],
  },
  {
    n: 8, title: 'Nothing is confidential',
    short: 'Everything shared in the project is non-confidential. Tell members before they contribute.',
    must: [
      {text: 'Everything disclosed in the project is non-confidential, whatever the markings.', ref: 'Project Charter §11'},
      {text: 'Members must not bring anything they need to keep secret.', ref: 'Practice'},
    ],
    links: [{label: 'Confidentiality', to: '/docs/legal/confidentiality'}],
  },
];
