import React from 'react';
import styles from './styles.module.css';

const Field = ({label, mark, note, member = true, wide}) => (
  <div className={`${styles.field} ${member ? styles.member : styles.other} ${wide ? styles.wide : ''}`}>
    <span className={styles.label}>{label}</span>
    <span className={styles.line} aria-hidden="true" />
    {mark && <span className={styles.mark} aria-label={`Area ${mark}`}>{mark}</span>}
    {note && <span className={styles.note}>{note}</span>}
  </div>
);

/**
 * Wireframes of the two pages a member completes. Layout follows the JDF v5.0.1 template.
 * Page numbers and the order of fields can differ in a project's own package, so find each area by its heading.
 */
export default function SignaturePages() {
  return (
    <div className={styles.wrap}>
      <div className={styles.legend}>
        <span><i className={`${styles.swatch} ${styles.member}`} /> The member completes</span>
        <span><i className={`${styles.swatch} ${styles.other}`} /> Someone else completes</span>
      </div>
      <div className={styles.pages}>
        <section className={styles.page} aria-label="Membership Agreement signature area wireframe">
          <header className={styles.head}>
            <strong>Membership Agreement</strong>
            <span>page 2 of the v5.0.1 template · the document executed to join</span>
          </header>
          <p className={styles.muted}>Sections 1 to 5 (project name, description, Steering Committee composition, leadership, sponsorship) are completed once by the project. The member does not change them.</p>
          <Field label="Membership Level" mark="1" wide note="Steering Member, General Member or Contributor. Choose one. The same level goes on the Sponsorship Agreement." />
          <div className={styles.cols}>
            <div>
              <div className={styles.colHead}>By the Project</div>
              <Field label="Signature" member={false} />
              <Field label="Print Name" member={false} />
              <Field label="Title: Chairperson" member={false} />
              <Field label="Company Name: [Project]" member={false} />
              <Field label="Email" member={false} />
              <Field label="Address (JDF entity)" member={false} />
              <Field label="Date" member={false} />
              <p className={styles.muted}>Countersigned by the Project Chairperson, after the member signs.</p>
            </div>
            <div>
              <div className={styles.colHead}>By the Member <span className={styles.mark}>2</span></div>
              <Field label="Signature" />
              <Field label="Print Name" />
              <Field label="Title" />
              <Field label="Company Name" note="Full legal entity name" />
              <Field label="Email" />
              <Field label="Address" note="Full postal address: street, town or city, postcode, country" />
              <Field label="Date" />
            </div>
          </div>
        </section>
        <section className={styles.page} aria-label="Project Sponsorship Agreement signature area wireframe">
          <header className={styles.head}>
            <strong>Project Sponsorship Agreement</strong>
            <span>last page of the v5.0.1 template · only members that pay a fee</span>
          </header>
          <p className={styles.muted}>The terms and fee table sit on the page before. The signature page is where the member completes the fields below.</p>
          <Field label="Fund Name" wide note="Name of the project's Directed Fund. Check it is not blank." />
          <Field label="Sponsorship Level" wide note="Must match the Membership Level in area 1" />
          <div className={styles.cols}>
            <div>
              <div className={styles.colHead}>Fund Participant <span className={styles.mark}>3</span></div>
              <Field label="(Print Sponsor Name)" note="Full legal entity paying the fee" />
              <Field label="Signature" />
              <Field label="Name" />
              <Field label="Title" />
              <Field label="Date" />
            </div>
            <div>
              <div className={styles.colHead}>Accepted: The Linux Foundation</div>
              <Field label="Signature" member={false} />
              <Field label="Name" member={false} />
              <Field label="Title" member={false} />
              <Field label="Date" member={false} />
              <p className={styles.muted}>Accepted by the Linux Foundation. It does not sign the Membership Agreement page.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
