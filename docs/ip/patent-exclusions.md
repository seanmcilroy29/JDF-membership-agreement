---
sidebar_position: 5
title: "Patent exclusions"
---

import Requirements from '@site/src/components/Requirements';

<Requirements
  summary={"The process members use to carve specific patents out of a deliverable, and when they can use it."}
  items={[{"text": "Only Working Group Participants can file an Exclusion Notice.", "ref": "Appendix B, exclusion clauses"}, {"text": "File in writing to the WG chair, before the Draft Deliverable becomes an Approved Deliverable.", "ref": "Appendix B, Options 1, 3 and 4"}, {"text": "Name each patent or application; for unpublished applications, give the text or identify the affected parts.", "ref": "Appendix B"}, {"text": "Anything not listed in the notice remains subject to the licensing commitment.", "ref": "Appendix B"}, {"text": "Exclusion Notices are published.", "ref": "Appendix B"}]}
  watch={["A prospective member asking to lodge an exclusion before joining. See the standard reply.", "Treating the 45-day withdrawal rule as the exclusion deadline."]}
/>

## What an exclusion is

In RAND-RF, Open Web Foundation and W3C modes, a Working Group Participant can **exclude** specific patents or applications from its licensing commitment for a deliverable (Necessary, Granted or Essential Claims, according to the mode). It is a right that comes with **participation**, exercised for a particular Draft Deliverable, before it becomes an Approved Deliverable.

## How it works

1. **Who:** a Working Group Participant, so the organisation must already be a member and have Joined the WG.
2. **When:** before the Draft Deliverable is adopted as an Approved Deliverable.
3. **To whom:** written notice to the **Working Group chair**. In practice, copy the project's operations alias.
4. **What it must contain:**
   - issued patents and published applications: patent number(s), or title and application number(s);
   - unpublished applications: either the text of the filed application, or the specific part(s) of the Draft Deliverable whose implementation makes the claim necessary (the exclusion is then limited to those parts).
5. **Anything not listed stays licensed.**
6. **Publication:** the Chairperson (RAND-RF), Project Chair (OWF) or WG Chair (W3C) publishes Exclusion Notices. Some projects publish them in a `notices.md` file in the specification repository.
7. **Scope of effect:** for an unpublished application, naming the specific parts of the Draft Deliverable limits the exclusion to those parts. Supplying the application text excludes on the application's own terms.

## Which modes have an Exclusion Notice

| Mode | Notice goes to | Published by |
| --- | --- | --- |
| RAND-RF (Option 1) | WG chair | The Chairperson |
| Open Web Foundation 1.0 (Option 3) | WG chair | The Project Chair |
| W3C (Option 4) | WG chair | The WG Chair |
| International (Option 2) | Not by Exclusion Notice. The Common Patent Policy's declaration form records what the holder will license. | The Common Patent Policy process |

## What an exclusion is not

- **Not a condition of joining.** A non-member has no commitment to exclude from. An exclusion letter attached to an application is a side letter and is not accepted.
- **Not a blanket carve-out.** It names specific patents or applications for a specific deliverable.
- **Not an amendment.** It uses a process the agreement already contains.

## How long is the review window?

v5.0.1 sets **no fixed period**: exclusions can be filed at any time before the Steering Committee's final approval. JDF v6.0 introduces a **30-day exclusion period**. A project on v5 can set a window by Steering Committee policy without reopening the agreement. See [Deliverable lifecycle](../working-groups/deliverable-lifecycle.md).
