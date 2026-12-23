// Generic joining process, shared by the home page and the "How joining works" page.
// Sequence and roles follow the Appia (JDF v6.0) and Margo (JDF v5.0.1) membership guides.
// The agreement template only requires the signatures; the enrolment tool, timings and onboarding vary by project.

export const LANES = [
  {id: 'org', label: 'Joining organisation'},
  {id: 'pm', label: 'Project PM (Linux Foundation)'},
  {id: 'lf', label: 'Linux Foundation (e-signature)'},
  {id: 'chair', label: 'Project Chairperson'},
];

export const STAGES = [
  {id: 'before', label: '1 · Before you join', color: 'var(--part-1)'},
  {id: 'sign', label: '2 · Apply and sign', color: 'var(--part-3)'},
  {id: 'onboard', label: '3 · Onboarding', color: 'var(--part-5)'},
];

export const STEPS = [
  {n: 1, lane: 'org', stage: 'before', title: 'Review the agreement and choose a level',
    text: 'Legal reviews the project’s package, which cannot be changed, and the organisation chooses a membership level.',
    does: ['Read the pre-filled package for the project, not a generic copy.', 'Check who can sign for the organisation and its Affiliates.', 'Choose Steering, General or Contributor. Steering and General also need a Linux Foundation membership.'],
    output: 'A chosen level, a named authorised signatory and a billing contact.',
    to: '/docs/joining/membership-levels', toLabel: 'Membership levels'},
  {n: 2, lane: 'org', stage: 'sign', title: 'Apply through the project’s enrolment',
    text: 'The organisation completes the project’s enrolment form with its legal entity details.',
    does: ['Use the legal entity name exactly as it appears on the Linux Foundation membership record.', 'Give the full postal address of that entity.', 'Name the signatory and the billing contact (fees are invoiced to the billing contact).'],
    output: 'An application the project PM can review.',
    to: '/docs/joining/what-you-sign', toLabel: 'What you sign'},
  {n: 3, lane: 'pm', stage: 'sign', title: 'Application reviewed',
    text: 'The project PM validates the application against the project’s rules before anything is sent for signature.',
    does: ['Check the level is available and the entity is eligible.', 'Check the Linux Foundation membership exists for Steering and General sponsors.', 'Raise anything that does not fit before the envelope is created.'],
    output: 'An approved application.',
    to: '/docs/joining/who-can-join', toLabel: 'Who can join'},
  {n: 4, lane: 'lf', stage: 'sign', title: 'Agreement sent for e-signature',
    text: 'The package is generated and sent to the member’s authorised signatory.',
    does: ['The envelope carries the project’s unchanged package.', 'Organisations that must use their own e-signature system or paper agree that with membership operations first.'],
    output: 'An e-signature envelope with the signature areas marked.',
    to: '/docs/joining/signing', toLabel: 'Signing routes'},
  {n: 5, lane: 'org', stage: 'sign', title: 'Authorised signatory signs',
    text: 'The signatory completes every area that is theirs, as is. This is the step that most often goes wrong.',
    does: ['Area 1: Membership Level on the Membership Agreement.', 'Area 2: the member signature block, with name, title, legal entity name, email, full postal address and date.', 'Area 3 (funded levels only): the Sponsorship Agreement, with Fund Name, Sponsorship Level and Fund Participant.', 'No redlines and no side letters.'],
    output: 'A member-signed package. The Project and LF have not signed yet.',
    to: '/docs/joining/what-you-sign', toLabel: 'What you sign, page by page'},
  {n: 6, lane: 'chair', stage: 'sign', title: 'Project countersigns',
    text: 'The Chairperson signs the Membership Agreement for the Project, after the member.',
    does: ['Signs on the “By the Project” side of the Membership Agreement.', 'The member’s one-year term starts on this date (Project Charter §8.1).', 'Steering Committee Approval of a new member is recorded (Project Charter §1).'],
    output: 'A countersigned Membership Agreement.',
    to: '/docs/governance/term-and-withdrawal', toLabel: 'Term and renewal'},
  {n: 7, lane: 'lf', stage: 'sign', title: 'Fully executed',
    text: 'The Linux Foundation accepts the Sponsorship Agreement, the executed copy is filed and fees are invoiced.',
    does: ['The LF signatory accepts the Sponsorship Agreement only. It does not sign the Membership Agreement.', 'The member and the PM are notified.', 'Fees are due within 30 days of executing the Sponsorship Agreement (Sponsorship Agreement §2).'],
    output: 'A fully executed package and an invoice to the billing contact.',
    to: '/docs/fees/sponsorship', toLabel: 'Fees and sponsorship'},
  {n: 8, lane: 'pm', stage: 'onboard', title: 'Welcome and onboarding',
    text: 'The PM welcomes the organisation and explains how participation works.',
    does: ['Explains how the Working Groups run and which one the organisation is joining.', 'Reminds members that joining a Working Group is done through its Charter and does not need a new Membership Agreement.'],
    output: 'A welcomed member who knows what to do next.',
    to: '/docs/working-groups/charters-and-joining', toLabel: 'Working groups'},
  {n: 9, lane: 'org', stage: 'onboard', title: 'Participants get access',
    text: 'Each person from the organisation registers and is given access to the project’s tools.',
    does: ['Each participant registers with a work email on an approved member domain, where the project uses that control.', 'Everything shared in the project is non-confidential, and contributions carry the IP commitments of the Working Group Charter.', 'Participants should know the contribution rules before the first contribution.'],
    output: 'Named participants with access.',
    to: '/docs/ip/contributions', toLabel: 'Contributions'},
];
