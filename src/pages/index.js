import React, {useMemo, useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import RequestChecker from '@site/src/components/RequestChecker';
import styles from './index.module.css';

// "Before anything is signed": the rules that apply to every agreement, every time.
const RULES = [
  {title: 'The agreement is non-negotiable', text: 'Every member signs the same Membership Agreement Package, as is. No redlines, no amendments, whoever is asking.', to: '/docs/golden-rules#rule-1'},
  {title: 'No side letters', text: 'A letter that adds terms, representations or patent carve-outs is an amendment by another name. LF Legal does not sign them.', to: '/docs/golden-rules#rule-2'},
  {title: 'Same answer for everyone', text: 'What one organisation is told, every organisation is told. No special treatment for size, sector or urgency.', to: '/docs/golden-rules#rule-3'},
  {title: 'The right document and fields', text: 'The project’s own pre-filled package, current version, with the level, Fund Name and contracting entity completed.', to: '/docs/golden-rules#rule-4'},
  {title: 'Right signatures in the right places', text: 'An authorised signatory for the member; the Project Chairperson and the LF signatory on their own pages. Check every page.', to: '/docs/golden-rules#rule-5'},
  {title: 'LF membership comes first', text: 'Steering and General sponsorship require a separate Linux Foundation membership. Check it at the start, not at signature.', to: '/docs/golden-rules#rule-6'},
  {title: 'IP choices are already made', text: 'Copyright and patent modes are fixed in each Working Group Charter. Exclusions happen later, through the WG chair.', to: '/docs/golden-rules#rule-7'},
  {title: 'Nothing is confidential', text: 'Everything shared in the project is non-confidential. Tell members before they contribute.', to: '/docs/golden-rules#rule-8'},
];

// Front-cover topic finder. tags feed the search box.
const TOPICS = [
  {icon: '✍️', accent: 'blue', title: 'Signing the agreement', text: 'Who signs, in what order, and when membership starts.', to: '/docs/joining/signing', tags: 'sign signature signatory docusign countersign effective chairperson e-signature'},
  {icon: '🏷️', accent: 'teal', title: 'Membership levels', text: 'Steering, General and Contributor: what each can do and vote on.', to: '/docs/joining/membership-levels', tags: 'steering general contributor level invite vote'},
  {icon: '🏢', accent: 'navy', title: 'Who can join', text: 'Affiliates, control, alliances, consortia and individuals.', to: '/docs/joining/who-can-join', tags: 'affiliate control alliance consortium subsidiary parent individual'},
  {icon: '©️', accent: 'blue', title: 'Copyright', text: 'What members grant on their contributions, and the options a WG can pick.', to: '/docs/ip/copyright', tags: 'copyright licence license creative commons cc-by grant contribution owf'},
  {icon: '⚖️', accent: 'amber', title: 'Patents and IP exclusions', text: 'The patent modes, what is licensed, and how exclusion notices work.', to: '/docs/ip/patent-exclusions', tags: 'patent exclusion notice rand royalty w3c international owf necessary essential claims ipr'},
  {icon: '📄', accent: 'teal', title: 'Contributions', text: 'What counts as a contribution and the conditions for making one.', to: '/docs/ip/contributions', tags: 'contribution copyright owner disclose submit'},
  {icon: '🧭', accent: 'navy', title: 'Steering Committee and voting', text: 'Consensus, Supermajority, attendance rules, notice periods.', to: '/docs/governance/decision-making', tags: 'vote voting supermajority consensus quorum notice meeting steering committee chair'},
  {icon: '🛠️', accent: 'blue', title: 'Working groups', text: 'Joining a WG, specification modes and the path to an Approved Deliverable.', to: '/docs/working-groups/deliverable-lifecycle', tags: 'working group charter draft approved deliverable spec specification community traditional ip review'},
  {icon: '💷', accent: 'amber', title: 'Fees and sponsorship', text: 'LF membership, Directed Fund, payment terms and contracting party.', to: '/docs/fees/sponsorship', tags: 'fee fees payment invoice sponsorship directed fund lf membership procurement contracting party refund'},
  {icon: '🚪', accent: 'navy', title: 'Term, withdrawal and termination', text: 'Renewal, leaving, being removed, and what survives.', to: '/docs/governance/term-and-withdrawal', tags: 'term renewal withdraw withdrawal terminate termination leave 45 days'},
  {icon: '🔓', accent: 'teal', title: 'Confidentiality', text: 'Why nothing is confidential, and the rule on public disclosure.', to: '/docs/legal/confidentiality', tags: 'confidential confidentiality disclosure nda public'},
  {icon: '🤝', accent: 'blue', title: 'Antitrust, export and conduct', text: 'What members may not discuss, export rules, Code of Conduct.', to: '/docs/legal/antitrust-export-conduct', tags: 'antitrust competition pricing export code of conduct'},
];

const CATEGORIES = [
  {n: '1', title: 'Joining and signing', text: 'The package, the fields, levels, eligibility, signatures.', to: '/docs/joining/document-package'},
  {n: '2', title: 'Governance', text: 'Steering Committee, Chairperson, decisions, term and withdrawal.', to: '/docs/governance/steering-committee'},
  {n: '3', title: 'Intellectual property', text: 'Contributions, copyright, patent modes, exclusions, code and data.', to: '/docs/ip/overview'},
  {n: '4', title: 'Working groups', text: 'Charters, joining, specification modes, deliverables, non-members.', to: '/docs/working-groups/charters-and-joining'},
  {n: '5', title: 'Legal terms', text: 'Confidentiality, antitrust, export, marks, warranties, law.', to: '/docs/legal/confidentiality'},
  {n: '6', title: 'Fees and sponsorship', text: 'Project Sponsorship Agreement and the Directed Fund.', to: '/docs/fees/sponsorship'},
];

function Hero() {
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <p className={styles.eyebrow}>Joint Development Foundation</p>
        <Heading as="h1" className="hero__title">Membership Agreement: Staff Guide</Heading>
        <p className="hero__subtitle">
          The JDF Membership Agreement Package has a lot of moving parts. This guide breaks it down,
          section by section, into what is mandatory, so every organisation gets the same answer.
        </p>
        <div className={styles.buttons}>
          <Link className="button button--secondary button--lg" to="/docs/golden-rules">Before anything is signed</Link>
          <a className={styles.textButton} href="#find-a-topic">Find a topic</a>
        </div>
      </div>
    </header>
  );
}

function Rules() {
  return (
    <section className={styles.rulesSection}>
      <div className="container">
        <div className={styles.rulesIntro}>
          <span className={styles.badge}>Read first</span>
          <Heading as="h2">Before anything is signed</Heading>
          <p className={styles.lede}>
            The agreement has many moving parts, but these apply to every organisation, every time.
            The first is the one that matters most: <strong>the Membership Agreement is non-negotiable.</strong>
          </p>
        </div>
        <ol className={styles.rules}>
          {RULES.map((r, i) => (
            <li key={r.title} className={i === 0 ? styles.ruleFirst : undefined}>
              <Link to={r.to}>
                <span className={styles.ruleN}>{i + 1}</span>
                <span>
                  <strong>{r.title}</strong>
                  <span className={styles.ruleText}>{r.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function TopicFinder() {
  const [q, setQ] = useState('');
  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return TOPICS;
    return TOPICS.filter((t) => `${t.title} ${t.text} ${t.tags}`.toLowerCase().includes(s));
  }, [q]);
  return (
    <section className={styles.topics} id="find-a-topic">
      <div className="container">
        <Heading as="h2">What are you looking for?</Heading>
        <p className={styles.lede}>Pick a topic, or type a word. Each page starts with the mandatory requirements and the clause they come from.</p>
        <input
          className={styles.search}
          type="search"
          placeholder="e.g. patent exclusion, signatory, supermajority, refund"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="Filter topics"
        />
        <div className={styles.topicGrid}>
          {shown.map((t) => (
            <Link key={t.to} className={clsx(styles.topicCard, styles[t.accent])} to={t.to}>
              <span className={styles.icon} aria-hidden="true">{t.icon}</span>
              <Heading as="h3">{t.title}</Heading>
              <span className={styles.topicText}>{t.text}</span>
            </Link>
          ))}
        </div>
        {shown.length === 0 && (
          <p>No topic matches. Try the <Link to="/docs/reference/glossary">glossary</Link> or the <Link to="/docs/reference/faq">FAQ</Link>.</p>
        )}
      </div>
    </section>
  );
}

function Requests() {
  return (
    <section className={styles.requests}>
      <div className="container">
        <Heading as="h2">Someone has asked for something</Heading>
        <p className={styles.lede}>The requests that come up again and again, with the standard answer. Click one to open it.</p>
        <RequestChecker compact />
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section className={styles.sections}>
      <div className="container">
        <Heading as="h2">The guide, from the top</Heading>
        <p className={styles.lede}>Six categories, following the agreement package. Each has subcategories that set out the mandatory requirements.</p>
        <div className={styles.sectionGrid}>
          {CATEGORIES.map((c) => (
            <Link key={c.to} className={styles.sectionCard} to={c.to}>
              <span className={styles.step}>Part {c.n}</span>
              <Heading as="h3">{c.title}</Heading>
              <p>{c.text}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Layout title="Staff Guide" description="Staff guide to the Joint Development Foundation Membership Agreement Package: mandatory requirements, section by section.">
      <Hero />
      <main>
        <Rules />
        <TopicFinder />
        <Requests />
        <Categories />
      </main>
    </Layout>
  );
}
