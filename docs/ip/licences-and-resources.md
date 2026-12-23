---
sidebar_position: 7
title: "Licences, policies and training"
---

import Requirements from '@site/src/components/Requirements';

<Requirements
  summary="Every licence and patent policy a Working Group Charter can select, where its text is, and where to learn the subject."
  items={[{"text": "The licence terms that apply are the ones named in the Working Group Charter the member has Joined, in the version the charter names. Do not substitute a newer version of a licence or policy.", "ref": "WG Charter §2; Appendix B preamble"}, {"text": "Copyright and patent terms for specifications apply to Approved Deliverables and their Contributions only. Source code and datasets are licensed under the licence the charter names.", "ref": "WG Charter §2; Appendix B, patent options"}, {"text": "A project may select different options in each Working Group, so check the charter before answering a licensing question.", "who": "Practice"}]}
  watch={["Quoting the current version of a policy when the charter pins an older one (see the W3C row).", "Assuming a code licence says anything about patents. Check the licence text: some grant patent rights expressly, some are silent.", "Treating a link on this page as the governing text. The text in the project's own package governs."]}
/>

This page collects the licence and policy texts that the v5.0.1 package refers to, and the training material that explains them. It is a reference, not advice: for a question about what a term means for a particular organisation, their own counsel decides.

Each link opens in a new tab. Links to licence texts point to the [SPDX License List](https://spdx.org/licenses/) entry, which gives the canonical identifier and a copy of the text, or to the steward's own page where one exists.

## How a charter pulls these together

| Material | Selected in | Choice | Where the terms are |
| --- | --- | --- | --- |
| Specification copyright | WG Charter §2(3), Traditional Mode | Copyright Grant to Project, CC BY 4.0, or OWF 1.0 | Appendix B, Copyright Options 1 and 2; OWFa 1.0 |
| Specification patents | WG Charter §2(4), Traditional Mode | RAND-RF, International, OWF 1.0, W3C, or none | Appendix B, Patent Options 1 to 4 |
| Specification copyright and patents | WG Charter §2, Community Specification mode | Fixed by the mode | The Community Specification 1.0 materials |
| Source code | WG Charter §2 | Apache 2.0, MIT, MPL 2.0 or another named licence, plus DCO 1.1 | The licence text |
| Datasets | WG Charter §2 | One of five named data licences or another named licence | The licence text |

## Specifications: copyright

| Option | Licence text | What to check |
| --- | --- | --- |
| Copyright Grant to Project (Appendix B, Option 1) | In the package only | A licence, not an assignment. Contributors keep their copyright. Copyright in the *collective work* belongs to the Project (Option 1 §2). |
| Creative Commons Attribution 4.0 (Option 2) | [CC BY 4.0 legal code](https://creativecommons.org/licenses/by/4.0/legalcode) · [SPDX `CC-BY-4.0`](https://spdx.org/licenses/CC-BY-4.0.html) | Licenses copyright and related rights only. CC BY 4.0 states that patent and trademark rights are not licensed (§2(b)(2)), so the patent position comes from the WG's patent mode. |
| Open Web Foundation 1.0 | [OWF agreements, OWFa 1.0](https://www.openwebfoundation.org/the-agreements/the-owf-1-0-agreements-granted-claims/owfa-1-0) · [OWF FAQ](https://www.openwebfoundation.org/faqs/open-web-foundation-cla-1-0-owfa-1-0-faq) | Only available with the OWF patent mode (WG Charter §2(3)). The OWFa 1.0 and the OWF CLA 1.0 each combine a copyright grant, with an attribution condition, and a patent commitment. |
| Community Specification mode | [Community Specification 1.0 materials](https://github.com/CommunitySpecification/Community_Specification) · [SPDX `Community-Spec-1.0`](https://spdx.org/licenses/Community-Spec-1.0.html) | One licence covers both copyright and patents. It requires attribution to the Working Group, and it is not intended for source code. |

## Specifications: patents

| Mode | Policy text | What to check |
| --- | --- | --- |
| RAND-RF (Option 1) | In the package only | Defines its own **Necessary Claims**. The licence is non-sublicensable and offered to all applicants, for conformant implementations of the Approved Deliverable. |
| International (Option 2) | [Common Patent Policy for ITU-T/ITU-R/ISO/IEC](https://www.itu.int/en/ITU-T/ipr/Pages/policy.aspx) · [ISO patents page](https://www.iso.org/patents) · [template's link](https://www.iso.org/iso-standards-and-patents.html) | The policy, guidelines and declaration form apply with project terms substituted. The policy's code of practice has the patent holder choose between licensing free of charge, licensing on reasonable terms, or not licensing; in the last case the deliverable should not depend on the patent. |
| Open Web Foundation 1.0 (Option 3) | [OWFa 1.0](https://www.openwebfoundation.org/the-agreements/the-owf-1-0-agreements-granted-claims/owfa-1-0) | Uses **Granted Claims**. Binds the current and one prior version of each Approved Deliverable. |
| W3C (Option 4) | [W3C Patent Policy, 5 February 2004 (updated 1 August 2017)](https://www.w3.org/Consortium/Patent-Policy-20170801/) · [W3C Patent Policy, current](https://www.w3.org/policies/patent-policy/) | Uses **Essential Claims** as the W3C Patent Policy defines them. The template links to the **2004** version, so quote that one unless LF Legal says otherwise. See [Open questions](../reference/open-questions.md), Q12. |
| Community Specification mode | [SPDX `Community-Spec-1.0`](https://spdx.org/licenses/Community-Spec-1.0.html) | Patent licences extend to Draft and Approved Specifications, subject to the contributor's exclusions under the licence's own exclusion section. |
| No patent licence | n/a | Nothing is granted. Say so plainly to implementers. |

The three claim definitions are not interchangeable:

| Term | Used in | Defined by |
| --- | --- | --- |
| Necessary Claims | RAND-RF | Appendix B, Option 1 §3: claims that cannot be avoided by a technically reasonable non-infringing alternative, limited to normative portions of an Approved Deliverable within Scope. Excludes design patents. |
| Granted Claims | Open Web Foundation | The OWFa 1.0 text |
| Essential Claims | W3C | The W3C Patent Policy |

## Source code

Contributors certify each contribution under the [Developer Certificate of Origin 1.1](https://developercertificate.org/), and the code is licensed under the licence the charter names. The DCO is a certification of provenance, made by each individual contributor, usually as a `Signed-off-by` line on the commit. It is not a licence and grants no patent rights. See the [Linux Foundation's DCO guidance](https://bestpractices.linuxfoundation.org/ip/contribution-mechanisms-dco.html).

| Licence | Text | Patent position | Type |
| --- | --- | --- | --- |
| Apache 2.0 | [apache.org](https://www.apache.org/licenses/LICENSE-2.0) · [SPDX `Apache-2.0`](https://spdx.org/licenses/Apache-2.0.html) | Express patent licence from each contributor, with a termination right if the recipient sues over the work | Permissive |
| MIT | [opensource.org](https://opensource.org/licenses/MIT) · [SPDX `MIT`](https://spdx.org/licenses/MIT.html) | No express patent grant | Permissive |
| Mozilla Public License 2.0 | [mozilla.org](https://www.mozilla.org/MPL/2.0/) · [SPDX `MPL-2.0`](https://spdx.org/licenses/MPL-2.0.html) | Express patent grant from each contributor | Weak (file-level) copyleft |

Use [SPDX licence identifiers](https://spdx.dev/learn/handling-license-info/) in source files (`SPDX-License-Identifier: Apache-2.0`) so the licence of each file is unambiguous to scanners and to reviewers.

## Datasets

| Licence | Text | In short |
| --- | --- | --- |
| CDLA-Permissive-1.0 | [SPDX](https://spdx.org/licenses/CDLA-Permissive-1.0.html) · [CDLA site](https://cdla.dev/version-1-0-license-agreements/) | Permissive. The CDLA site recommends that new collaborations consider 2.0 instead. See [Open questions](../reference/open-questions.md), Q13. |
| CC0 1.0 | [Legal code](https://creativecommons.org/publicdomain/zero/1.0/legalcode) · [SPDX `CC0-1.0`](https://spdx.org/licenses/CC0-1.0.html) | Public-domain dedication with a fallback licence. Does not waive patent or trademark rights. |
| Open Use of Data Agreement 1.0 | [SPDX `O-UDA-1.0`](https://spdx.org/licenses/O-UDA-1.0.html) | Short and permissive: no restriction on use or modification, with attribution and liability terms passed downstream. |
| CDLA-Sharing-1.0 | [SPDX](https://spdx.org/licenses/CDLA-Sharing-1.0.html) · [CDLA site](https://cdla.dev/version-1-0-license-agreements/) | Copyleft-style: recipients who share the data, including modified data, do so under the same agreement. |
| Computational Use of Data Agreement 1.0 | [SPDX `C-UDA-1.0`](https://spdx.org/licenses/C-UDA-1.0.html) | Limits use of the data to computational use. |
| CDLA-Permissive-2.0 (not listed in the v5.0.1 template) | [CDLA site](https://cdla.dev/permissive-2-0/) · [SPDX](https://spdx.org/licenses/CDLA-Permissive-2.0.html) | Shorter rewrite of the permissive agreement. Selectable only as "Other" in a v5.0.1 charter. |

## Learn more

### Linux Foundation training

| Course | For | Notes |
| --- | --- | --- |
| [Open Source Licensing Basics for Software Developers (LFC191)](https://training.linuxfoundation.org/training/open-source-licensing-basics-for-software-developers) | Anyone who needs the working model: copyright, licences, patents as they apply to open source | Announced as free and self-paced. Check the course page for the current offer. |
| [Introduction to Open Source License Compliance Management (LFC193)](https://training.linuxfoundation.org/training/introduction-to-open-source-license-compliance-management-lfc193/) | Project managers, engineers and managers responsible for architecture and strategy | Developed with OpenChain; announced as free with individual certification. The Linux Foundation recommends taking LFC191 first. |
| [Implementing Open Source License Compliance Management (LFC194)](https://training.linuxfoundation.org/training/implementing-open-source-license-compliance-management-lfc194/) | Teams building a compliance programme | Follow-on to LFC193. |
| [Open Source Compliance Programs (LFC206)](https://training.linuxfoundation.org/training/open-source-compliance/) | Running a compliance process and evaluating its evidence | Part of the Open Source Management and Strategy series (LFC202 to LFC208). |

### Linux Foundation and SPDX references

- [Linux Foundation best practices: Community Specifications](https://bestpractices.linuxfoundation.org/standards/community-specs.html), on how the governance policy and contribution process reinforce the Community Specification licence.
- [OpenChain training announcement](https://openchainproject.org/news/2021/12/16/openchain-online-training), the source of LFC193.
- [SPDX License List](https://spdx.org/licenses/) and [how to use licence identifiers](https://spdx.dev/learn/handling-license-info/).
- [Community Data License Agreement](https://cdla.dev/) and its [FAQ](https://cdla.dev/faq-resources/faq/).

### Joint Development Foundation

- [JDF FAQ](https://jointdevelopment.org/faq/): projects use the JDF agreements as they are, and membership is limited to organisations that can commit to the IP terms the project selected.
- [Start a project](https://jointdevelopment.org/get-started/): the template package, and the choice of IP policies.
- [JDF policies](https://jointdevelopment.org/policies/): antitrust, trademark, good standing, code of conduct, terms of service and privacy.
- [Community Covenant 1.0](https://community-covenant.net/version/1/0/), the code of conduct the Project Charter adopts (§15).

## Links that need a human to check

These links come from the v5.0.1 template, which was written some years ago. They are listed so someone with access to the live sites can confirm them. The links above are the ones this guide uses.

| Template reference | Where it appears | Status |
| --- | --- | --- |
| `openwebfoundation.org/legal/the-owf-1-0-agreements/owfa-1-0` and the OWF CLA 1.0 page | Appendix B, Option 3 | Other sources list these agreements under `/the-agreements/` paths on the same site. Confirm the template's paths still redirect. |
| `w3.org/Consortium/Patent-Policy-20040205` | Appendix B, Option 4 | Still published, as the 2004 version. Newer W3C Patent Policy versions exist. |
| `iso.org/iso-standards-and-patents.html` | Appendix B, Option 2 | Confirm it still resolves. The ISO patents page is `iso.org/patents`. |
