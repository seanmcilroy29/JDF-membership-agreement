---
sidebar_position: 1
title: "IP at a glance"
---

import Requirements from '@site/src/components/Requirements';

<Requirements
  summary={"Who sets the IP terms, and where to find them."}
  items={[{"text": "Each WG must specify its copyright mode and patent mode before work starts on any Draft or Approved Deliverable (other than code or data).", "ref": "WG Charter §2(3), §2(4)"}, {"text": "Participants are subject only to the options selected in that WG's charter; no other rights are granted.", "ref": "Appendix B preamble"}, {"text": "Patent assurances bind successors-in-interest; patent transfers must carry the commitment.", "ref": "Appendix B, all patent options"}, {"text": "A member's IP commitments to a WG begin when it Joins that WG, not when it signs the Membership Agreement.", "ref": "Project Charter §18.6; WG Charter, closing paragraph"}]}
  watch={["Telling an organisation it can negotiate or choose its own patent or copyright terms. The WG has already chosen.", "Answering a licensing question from this guide without checking the charter of the WG concerned."]}
/>

Intellectual property in a JDF project is set **per Working Group**, in its Working Group Charter, before any work starts. A project can select different options in different Working Groups. The terms are not negotiated with individual members: the [JDF FAQ](https://jointdevelopment.org/faq/) is explicit that membership is limited to organisations able to commit to the IP terms the project selected.

## Five layers, five sources

| Layer | Set where | Options in v5.0.1 |
| --- | --- | --- |
| **Contributions** (inbound conditions) | Project Charter §7; Appendix A §5.2 | Apply to every member: contribute only what you own or have the right to contribute, and disclose known copyright owners |
| **Specification copyright** (Traditional Mode) | WG Charter §2(3); Appendix B | Copyright Grant to the Project; Creative Commons Attribution 4.0; Open Web Foundation 1.0 |
| **Specification patents** (Traditional Mode) | WG Charter §2(4); Appendix B | RAND royalty-free; International (ITU/ISO/IEC); Open Web Foundation 1.0; W3C; no patent licence |
| **Specifications in Community Specification mode** | WG Charter §2 | Copyright and patents together, under the Community Specification 1.0 materials |
| **Source code** | WG Charter §2 | DCO 1.1 plus Apache 2.0, MIT, MPL 2.0 or another named licence |
| **Datasets** | WG Charter §2 | CDLA-Permissive-1.0, CC0 1.0, O-UDA, CDLA-Sharing-1.0, C-UDA or another named licence |

The layers do not overlap. The copyright and patent modes apply to specifications. Source code and datasets sit outside them and are governed by the licence the charter names, so the patent position for code comes from that licence, not from the patent mode. Every licence, policy and course referred to here is linked from [Licences, policies and training](licences-and-resources.md).

## Licence, not assignment

Under every option in Appendix B, a member **licenses** its contributions. It keeps the copyright in its own material, and the Project takes no ownership of it. The one transfer of ownership is of the *collective work* under Copyright Option 1, which belongs to the Project. A request to assign copyright in a contribution is a different arrangement from anything in the package, so refer it to LF Legal before answering. The full table is in [Copyright: who owns what](copyright.md#who-owns-what).

## What staff most often get wrong

- Telling an organisation it can choose its own patent terms. It cannot; the WG has chosen.
- Treating an exclusion request as a negotiation of the agreement. It is a separate process with its own timing. See [Patent exclusions](patent-exclusions.md).
- Forgetting that a patent commitment is made by **Joining** a WG, not by signing the Membership Agreement.
- Assuming the three patent claim definitions (Necessary, Granted, Essential) mean the same thing. They do not. See [Patent modes](patent-modes.md).

## Pages in this section

- [Contributions](contributions.md)
- [Copyright](copyright.md)
- [Patent modes](patent-modes.md)
- [Patent exclusions](patent-exclusions.md)
- [Source code and datasets](code-and-data.md)
- [Licences, policies and training](licences-and-resources.md)
