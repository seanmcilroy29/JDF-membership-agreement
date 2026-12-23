---
sidebar_position: 4
title: "Patent modes"
---

import Requirements from '@site/src/components/Requirements';

<Requirements
  summary={"What members commit to license, under each mode a WG can choose."}
  items={[{"text": "Each Traditional Mode WG selects exactly one patent mode before work begins.", "ref": "WG Charter §2(4)"}, {"text": "Patent commitments cover specifications, not source code or datasets.", "ref": "Appendix B, each option"}, {"text": "Commitments bind successors; transfers of covered patents must carry the commitment forward.", "ref": "Appendix B, patent options preamble"}, {"text": "Commitments attach to Approved Deliverables. Exclusions must be made before the Steering Committee approves the deliverable.", "ref": "Appendix B, Options 1, 3, 4"}]}
  watch={["Using Necessary, Granted and Essential Claims as if they were one concept.", "Telling an implementer that a patent licence exists for a Draft Deliverable. The commitment attaches on approval."]}
/>

Each Traditional Mode WG picks **one** patent mode. It applies to specifications, not to source code or datasets (those follow their own licences; see [Source code and datasets](code-and-data.md)).

| Mode | In short | Exclusions? |
| --- | --- | --- |
| **RAND-RF** (Option 1) | Each participant offers all applicants a royalty-free, non-exclusive, worldwide, **non-sublicensable**, perpetual patent licence to its **Necessary Claims**, on fair, reasonable and non-discriminatory terms, to make, have made, use, import, offer to sell, sell and distribute conformant implementations of an Approved Deliverable. It applies only to the extent the implementation implements the Approved Deliverable and all required portions are implemented. | Yes, by Exclusion Notice to the WG chair before approval. Published by the Chairperson. |
| **International** (Option 2) | The [Common Patent Policy for ITU-T/ITU-R/ISO/IEC](https://www.itu.int/en/ITU-T/ipr/Pages/policy.aspx), its guidelines and its declaration form apply, with project terms substituted for ITU, ISO and IEC terms. WGs prefer technology with no known patent claims, or declared under Clause 1 (free of charge) of the form. | Through patent declarations under the Common Patent Policy. |
| **Open Web Foundation 1.0** (Option 3) | Participants are bound by the [OWFa 1.0](https://www.openwebfoundation.org/the-agreements/the-owf-1-0-agreements-granted-claims/owfa-1-0) for the current and one immediately prior version of each Approved Deliverable, and are deemed to have signed the OWF CLA 1.0 for their contributions. | Yes, by Exclusion Notice to the WG chair before approval. Published by the Project Chair. |
| **W3C** (Option 4) | Participants license their **Essential Claims**, as the [W3C Patent Policy](https://www.w3.org/Consortium/Patent-Policy-20040205/) defines them, on W3C royalty-free terms, as if the Approved Deliverable were a W3C Recommendation. | Yes, by Exclusion Notice to the WG chair before approval. Published by the WG Chair. |
| **No patent licence** | No patent licences are granted for the Draft or Approved Deliverables. | n/a |

## Three claim definitions, three scopes

| Term | Mode | Scope |
| --- | --- | --- |
| **Necessary Claims** | RAND-RF | Claims of patents and applications (not design patents) owned or Controlled by the participant or its Affiliates, now or later, that are infringed by the **normative** portions of an Approved Deliverable within Scope and cannot be avoided by a technically reasonable non-infringing alternative. |
| **Granted Claims** | Open Web Foundation | As defined in the OWFa 1.0 text. |
| **Essential Claims** | W3C | As defined in the W3C Patent Policy. |

When a legal team asks "what is covered", the answer depends on which of these the WG's mode uses. Quote the definition from the mode the charter selects. The [licences page](licences-and-resources.md) links each source.

## What RAND-RF does not cover

Necessary Claims exclude, among others: claims that read only on an implementation example in the deliverable; claims infringed only by enabling technologies not set out in the deliverable; technologies developed elsewhere and only referred to; portions of a product not required for conformance; and illustrative, sample or reference code. Design patents are excluded.

## When the commitment bites

Commitments attach to **Approved Deliverables**, once the Steering Committee approves them. Exclusions must be made **before** that point. After a member withdraws, the 45-day rule in Project Charter §8.5 keeps commitments alive for claims in a Draft Deliverable 45 days before the withdrawal date. See [Term, withdrawal and termination](../governance/term-and-withdrawal.md).

## Older projects and template points to check

- Some projects formed on earlier templates use **Open Web Foundation 0.9** rather than 1.0. Quote the version in the project's own charter, not this page.
- Option 4 points to the 5 February 2004 version of the W3C Patent Policy. See [Open questions](../reference/open-questions.md), Q12.
- The OWF option's exclusion paragraph cross-refers to "Section 4 of this patent policy" for the licensing commitment and uses "Essential Claim" in a mode that defines Granted Claims. Treat these as drafting points for LF Legal, not as changes to the agreement. See Q14.
