import React, {useEffect, useMemo, useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import RequestChecker from '@site/src/components/RequestChecker';
import Swimlane from '@site/src/components/Swimlane';
import {PARTS} from '@site/src/data/journey';
import {LANES, STAGES, STEPS} from '@site/src/data/joining';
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
  {icon: '🗺️', accent: 'teal', title: 'How joining works', text: 'Nine steps, four roles: who does what from application to onboarding.', to: '/docs/joining/how-joining-works', tags: 'process steps swimlane apply enrol enroll docusign onboarding pm chair'},
  {icon: '📝', accent: 'blue', title: 'What you sign', text: 'The signature areas, page by page: level, signature block, full address, Sponsorship Agreement.', to: '/docs/joining/what-you-sign', tags: 'sign area address company name level fund name sponsorship page postal'},
  {icon: '✍️', accent: 'blue', title: 'Signing the agreement', text: 'Who signs, in what order, and when membership starts.', to: '/docs/joining/signing', tags: 'sign signature signatory docusign countersign effective chairperson e-signature'},
  {icon: '🏷️', accent: 'teal', title: 'Membership levels', text: 'Steering, General and Contributor: what each can do and vote on.', to: '/docs/joining/membership-levels', tags: 'steering general contributor level invite vote'},
  {icon: '🏢', accent: 'navy', title: 'Who can join', text: 'Affiliates, control, alliances, consortia and individuals.', to: '/docs/joining/who-can-join', tags: 'affiliate control alliance consortium subsidiary parent individual'},
  {icon: '©️', accent: 'blue', title: 'Copyright', text: 'What members grant on their contributions, and the options a WG can pick.', to: '/docs/ip/copyright', tags: 'copyright licence license creative commons cc-by grant contribution owf'},
  {icon: '⚖️', accent: 'amber', title: 'Patents and IP exclusions', text: 'The patent modes, what is licensed, and how exclusion notices work.', to: '/docs/ip/patent-exclusions', tags: 'patent exclusion notice rand royalty w3c international owf necessary essential claims ipr'},
  {icon: '📚', accent: 'teal', title: 'Licences, policies and training', text: 'Every licence and patent policy a charter can select, with links to the texts, and Linux Foundation courses.', to: '/docs/ip/licences-and-resources', tags: 'licence license spdx apache mit mpl cdla cc0 dco course training lfc191 lfc193 openchain community specification w3c itu owfa reference'},
  {icon: '📄', accent: 'teal', title: 'Contributions', text: 'What counts as a contribution and the conditions for making one.', to: '/docs/ip/contributions', tags: 'contribution copyright owner disclose submit'},
  {icon: '🧭', accent: 'navy', title: 'Steering Committee and voting', text: 'Consensus, Supermajority, attendance rules, notice periods.', to: '/docs/governance/decision-making', tags: 'vote voting supermajority consensus quorum notice meeting steering committee chair'},
  {icon: '🛠️', accent: 'blue', title: 'Working groups', text: 'Joining a WG, specification modes and the path to an Approved Deliverable.', to: '/docs/working-groups/deliverable-lifecycle', tags: 'working group charter draft approved deliverable spec specification community traditional ip review'},
  {icon: '💷', accent: 'amber', title: 'Fees and sponsorship', text: 'LF membership, Directed Fund, payment terms and contracting party.', to: '/docs/fees/sponsorship', tags: 'fee fees payment invoice sponsorship directed fund lf membership procurement contracting party refund'},
  {icon: '🚪', accent: 'navy', title: 'Term, withdrawal and termination', text: 'Renewal, leaving, being removed, and what survives.', to: '/docs/governance/term-and-withdrawal', tags: 'term renewal withdraw withdrawal terminate termination leave 45 days'},
  {icon: '🔓', accent: 'teal', title: 'Confidentiality', text: 'Why nothing is confidential, and the rule on public disclosure.', to: '/docs/legal/confidentiality', tags: 'confidential confidentiality disclosure nda public'},
  {icon: '🤝', accent: 'blue', title: 'Antitrust, export and conduct', text: 'What members may not discuss, export rules, Code of Conduct.', to: '/docs/legal/antitrust-export-conduct', tags: 'antitrust competition pricing export code of conduct'},
];

function Hero() {
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <p className={styles.eyebrow}>Joint Development Foundation</p>
        <Heading as="h1" className="hero__title">Membership Agreement: Staff Guide</Heading>
        <p className="hero__subtitle">
          What each document in the Membership Agreement Package makes mandatory, with the clause it comes from.
        </p>
        <div className={styles.buttons}>
          <Link className="button button--secondary" to="/docs/joining/how-joining-works">How joining works</Link>
          <Link className="button button--outline button--secondary" to="/docs/golden-rules">Before anything is signed</Link>
        </div>
      </div>
    </header>
  );
}

const SECTIONS = [
  {id: 'how-membership-works', label: 'How membership works'},
  {id: 'rules', label: 'Before anything is signed'},
  {id: 'find-a-topic', label: 'Find a topic'},
  {id: 'requests', label: 'Someone has asked'},
  {id: 'the-guide', label: 'The guide, from the top'},
];

function SideMenu() {
  const [current, setCurrent] = useState(SECTIONS[0].id);
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const seen = new Map();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => seen.set(e.target.id, e.isIntersecting));
      const first = SECTIONS.find((x) => seen.get(x.id));
      if (first) setCurrent(first.id);
    }, {rootMargin: '-90px 0px -55% 0px'});
    SECTIONS.forEach((x) => { const el = document.getElementById(x.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <nav className={styles.side} aria-label="On this page">
      <p className={styles.sideTitle}>On this page</p>
      <ul>
        {SECTIONS.map((x) => (
          <li key={x.id}><a href={`#${x.id}`} className={clsx(current === x.id && styles.sideOn)} aria-current={current === x.id ? 'true' : undefined}>{x.label}</a></li>
        ))}
      </ul>
      <p className={styles.sideTitle}>Jump to a part</p>
      <ol className={styles.sideParts}>
        {PARTS.map((p) => (
          <li key={p.n} style={{'--seg': `var(--part-${p.n})`}}><Link to={p.to}>{p.title}</Link></li>
        ))}
      </ol>
    </nav>
  );
}

function HowMembershipWorks() {
  return (
    <section className={styles.block} id="how-membership-works">
      <Heading as="h2">How membership works</Heading>
      <p className={styles.lede}>
        Nine steps across four roles. Pick a step to see who does it and what they sign, or filter to your own role.
        {' '}<Link to="/docs/joining/what-you-sign">What you sign, page by page →</Link>
      </p>
      <Swimlane lanes={LANES} stages={STAGES} steps={STEPS} compact initial={5} />
    </section>
  );
}

function Rules() {
  return (
    <section className={styles.block} id="rules">
      <div>
        <div className={styles.rulesIntro}>
          <Heading as="h2">Before anything is signed</Heading>
          <p className={styles.lede}>
            Eight rules for every organisation, every time. The first matters most: <strong>the Membership Agreement is non-negotiable.</strong>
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
    <section className={styles.block} id="find-a-topic">
      <div>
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
    <section className={styles.block} id="requests">
      <div>
        <Heading as="h2">Someone has asked for something</Heading>
        <p className={styles.lede}>The requests that come up again and again, with the standard answer. Click one to open it.</p>
        <RequestChecker compact />
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section className={styles.block} id="the-guide">
      <div>
        <Heading as="h2">The guide, from the top</Heading>
        <p className={styles.lede}>
          Six parts, in the order an organisation meets the agreement package: join and sign, how the project is run, how the work
          is done, what that work is licensed under, the legal terms around it, and the fees. The colours run from cool at the start
          to warm at the finish.
        </p>
        <ol className={styles.journeyBar} aria-hidden="true">
          {PARTS.map((p) => <li key={p.n} style={{'--seg': `var(--part-${p.n})`}} />)}
        </ol>
        <div className={styles.sectionGrid}>
          {PARTS.map((c) => (
            <Link key={c.to} className={styles.sectionCard} style={{'--seg': `var(--part-${c.n})`}} to={c.to}>
              <span className={styles.step}>Part {c.n} of 6</span>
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
      <main className={styles.layout}>
        <SideMenu />
        <div className={styles.content}>
          <HowMembershipWorks />
          <Rules />
          <TopicFinder />
          <Requests />
          <Categories />
        </div>
      </main>
    </Layout>
  );
}
