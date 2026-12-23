---
sidebar_position: 6
title: "What you sign"
---

import Requirements from '@site/src/components/Requirements';
import Checklist from '@site/src/components/Checklist';
import SignaturePages from '@site/src/components/SignaturePages';

<Requirements
  summary={"Two documents, three areas. Each one is completed by a named person on a named page."}
  items={[{"text": "The member signs the Membership Agreement: the level, then the member signature block.", "ref": "Membership Agreement"}, {"text": "The Project Chairperson countersigns the same page for the Project.", "ref": "Membership Agreement; Project Charter §8.1"}, {"text": "Funded members sign the Project Sponsorship Agreement, and the Linux Foundation accepts it.", "ref": "Sponsorship Agreement"}, {"text": "The documents are signed as they stand. No page is edited.", "ref": "Package"}]}
  watch={["A region or a country in the address field instead of a full postal address.", "A level that differs between the Membership Agreement and the Sponsorship Agreement.", "A company name that differs from the Linux Foundation membership record.", "A signatory who cannot bind the organisation and its Affiliates.", "Skipping the Sponsorship Agreement at a funded level."]}
/>

## The two pages, and the areas on them

The member completes the highlighted fields. Numbers mark the areas. The wireframes follow the v5.0.1 template. Page numbers differ in other versions, so find each area by its heading.

<SignaturePages />

| Area | Document and page | Completed by | Fields |
| --- | --- | --- | --- |
| **1** | Membership Agreement, page 2 | Member | Membership Level |
| **2** | Membership Agreement, page 2 | Member (the Project side is completed by the Chairperson) | Signature, Print Name, Title, Company Name, Email, Address, Date |
| **3** | Project Sponsorship Agreement, last page | Member (accepted by the Linux Foundation) | Fund Name, Sponsorship Level, Fund Participant name, signature, name, title, date |

Area 3 applies to Steering and General Members only. Contributors do not pay a fee, so they do not sign it. The Appia and Margo guides describe the same three areas, so a member signing for either project meets exactly these.

## Details that need care

**Address.** The address is the postal address of the legal entity that is signing: street, town or city, postcode and country. The Appia and Margo guides do not accept a region or a country on its own, because the contracting party must be identifiable. The template has an address field and does not set the format, so this is project practice, and a good one.

**Company name.** Use the legal entity name exactly as it appears on the Linux Foundation membership record. A trading name or a parent's name leads to a mismatch with billing, and a second round of signatures.

**Level.** The level appears on the Membership Agreement and again as the Sponsorship Level. They must match. A Contributor level has no Sponsorship Agreement.

**Authorised signatory.** The person signing must be able to bind the organisation and the Affiliates that will participate. If they cannot, the organisation needs a different signatory before the envelope is sent. See [Who can join](./who-can-join.md).

**Countersignature.** The Chairperson signs after the member. The member's one-year term starts on that date. The LF signature belongs on the Sponsorship Agreement only.

**Fund Name.** It is pre-filled in some projects and blank in others. A blank Fund Name leaves procurement unable to tell which project the invoice is for.

## After execution

1. The executed package is sent to the member and filed.
2. The billing contact is invoiced for funded levels, due within 30 days.
3. The project PM welcomes the organisation.
4. Each participant registers with a work email, on an approved domain where the project uses that control.

See [How joining works](./how-joining-works.md) for the full sequence, and [Signing and countersigning](./signing.md) for the checklist.

## Final check

<Checklist id="what-you-sign" title="Signature areas" items={[
  {text: 'Area 1: Membership Level is selected'},
  {text: 'Area 2: signature, name, title, legal entity name, email and date are complete'},
  {text: 'Area 2: the address is a full postal address, with street, town or city, postcode and country'},
  {text: 'Company name matches the Linux Foundation membership record'},
  {text: 'Area 3 (funded levels): Fund Name, Sponsorship Level and Fund Participant are complete, and the level matches Area 1'},
  {text: 'The signatory is authorised to bind the organisation and its Affiliates'},
  {text: 'The Chairperson has countersigned the Membership Agreement; the Linux Foundation has accepted the Sponsorship Agreement'},
]} />
