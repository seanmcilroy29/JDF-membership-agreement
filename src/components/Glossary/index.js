import React, {useMemo, useState} from 'react';
import styles from './styles.module.css';

// Defined terms from the JDF v5.0.1 Membership Agreement Package.
// "plain" is a staff paraphrase; "ref" points to the defining clause, which governs.
const TERMS = [
  {term: 'Affiliate', plain: 'Any entity that controls the member, is controlled by it, or is under common control with it. Affiliates are covered by the member’s agreement.', ref: 'Project Charter §18.1'},
  {term: 'Approval / Approve / Approved', plain: 'A decision made by consensus, or by Supermajority Vote where consensus cannot be reached.', ref: 'Project Charter §18.2, §4.1'},
  {term: 'Approved Deliverable', plain: 'The final version of a Draft Deliverable, approved by the Steering Committee. Patent commitments attach to it.', ref: 'Appendix A §5.1'},
  {term: 'Chairperson', plain: 'Leads the Steering Committee: meetings, votes, notices, finance and tracking Working Groups. Signs the Membership Agreement for the Project. May delegate.', ref: 'Project Charter §3.2'},
  {term: 'Contribution', plain: 'Material a member submits for inclusion in a deliverable, and which is included. Includes oral and written input made to improve the deliverable, unless clearly marked “not a contribution”.', ref: 'Appendix A §5.2'},
  {term: 'Contributor', plain: 'The entry membership level. Takes part in Working Groups designated by the Steering Committee. No Steering Committee seat and no vote on Supermajority decisions.', ref: 'Project Charter §2.3, §18.3'},
  {term: 'Control', plain: 'Direct or indirect control of more than 50% of the voting stock or decision-making authority.', ref: 'Project Charter §18.4'},
  {term: 'Draft Deliverable', plain: 'Any working version of a document the Working Group is developing, before it becomes an Approved Deliverable.', ref: 'Appendix A §5.3'},
  {term: 'Essential Claims', plain: 'In W3C Mode: patent claims that would necessarily be infringed by implementing the deliverable, as defined in the W3C Patent Policy.', ref: 'Appendix B, Patent Option 4'},
  {term: 'Exclusion Notice', plain: 'A written notice to the Working Group chair, before a Draft Deliverable is approved, that removes named patents or applications from the participant’s licensing commitment.', ref: 'Appendix B'},
  {term: 'General Member', plain: 'Takes part in every Working Group. No Steering Committee seat. Sponsors through a separate LF membership and the Project Sponsorship Agreement.', ref: 'Project Charter §2.2, §18.5'},
  {term: 'Granted Claims', plain: 'In Open Web Foundation Mode: the patent claims licensed under the OWFa 1.0.', ref: 'Appendix B, Patent Option 3'},
  {term: 'Join / Joined', plain: 'Being bound by a Working Group Charter, by making a Contribution to the Working Group or adding your name to its member list. Signing the Membership Agreement alone does not Join a Working Group.', ref: 'Project Charter §18.6'},
  {term: 'Necessary Claims', plain: 'In RAND-RF Mode: patent claims that cannot be avoided when implementing the normative parts of an Approved Deliverable within Scope. Excludes enabling technologies and examples.', ref: 'Appendix B, Patent Option 1 §3'},
  {term: 'Project', plain: 'The named series of Joint Development Foundation Projects, LLC. Use the formal name in all legal transactions.', ref: 'Project Charter §18.7, §10.2'},
  {term: 'Project Sponsorship Agreement', plain: 'The Directed Fund participation agreement between a sponsoring member and the Linux Foundation, which sets fees.', ref: 'Project Sponsorship Agreement'},
  {term: 'Scope', plain: 'The description of what a Working Group will develop. Every Working Group must have one. Patent commitments only cover material within Scope.', ref: 'Appendix A §5.4; Project Charter §18.11'},
  {term: 'Series Agreement', plain: 'The agreement that creates the Project as a series of Joint Development Foundation Projects, LLC.', ref: 'Project Charter §18.8'},
  {term: 'Steering Committee', plain: 'The body that governs the Project, coordinates Working Groups and manages assets.', ref: 'Project Charter §3.1'},
  {term: 'Steering Member', plain: 'Takes part in every Working Group and, unless waived under Membership Agreement §3, the Steering Committee.', ref: 'Project Charter §2.1, §18.9'},
  {term: 'Supermajority Vote', plain: 'At least three quarters of eligible voters, one vote per organisation. Eligible means attending at least 50% of the last 4 meetings (waived until 4 meetings have been held).', ref: 'Project Charter §18.10'},
  {term: 'Working Group', plain: 'A group set up by a Working Group Charter to develop material within its Scope.', ref: 'Project Charter §18.11'},
  {term: 'Working Group Participant', plain: 'A member (any level) that has Joined a Working Group.', ref: 'Project Charter §18.12'},
];

export default function Glossary() {
  const [q, setQ] = useState('');
  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? TERMS.filter((t) => `${t.term} ${t.plain}`.toLowerCase().includes(s)) : TERMS;
  }, [q]);
  return (
    <div>
      <input
        className={styles.search}
        type="search"
        placeholder="Filter terms, e.g. patent, vote, affiliate"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        aria-label="Filter glossary"
      />
      <dl className={styles.list}>
        {shown.map((t) => (
          <div key={t.term} className={styles.item} id={t.term.split(' ')[0].toLowerCase()}>
            <dt>{t.term} <span className={styles.ref}>{t.ref}</span></dt>
            <dd>{t.plain}</dd>
          </div>
        ))}
      </dl>
      {shown.length === 0 && <p>No matching terms.</p>}
    </div>
  );
}
