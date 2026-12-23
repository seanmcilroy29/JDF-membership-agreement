---
sidebar_position: 6
title: "Source code and datasets"
---

import Requirements from '@site/src/components/Requirements';

<Requirements
  summary={"How code and data contributions are licensed."}
  items={[{"text": "Code contributions follow DCO 1.1 and the WG's selected licence.", "ref": "WG Charter §2, Source Code"}, {"text": "Data contributions follow the WG's selected data licence.", "ref": "WG Charter §2, Dataset"}, {"text": "Neither code nor datasets may be a required element of an Approved Deliverable specification.", "ref": "WG Charter §2"}, {"text": "The specification patent modes do not apply to code or data. The patent position comes from the licence.", "ref": "Appendix B, patent options"}]}
  watch={["Assuming a permissive licence carries a patent grant. Apache 2.0 and MPL 2.0 grant patent rights expressly. MIT does not.", "Selecting the licence in the repository without checking it against the WG Charter."]}
/>

## Source code

Participants contributing source code agree that it is subject to:

- the [**Developer Certificate of Origin 1.1**](https://developercertificate.org/);
- the licence the WG selected: [**Apache 2.0**](https://www.apache.org/licenses/LICENSE-2.0), [**MIT**](https://opensource.org/licenses/MIT), [**Mozilla Public License 2.0**](https://www.mozilla.org/MPL/2.0/), or another named licence;
- any policies and governance rules in the code repository.

Source code **may not be a required element** of an Approved Deliverable specification.

**What the DCO is.** A certification, made by each contributor, that they wrote the contribution or otherwise have the right to submit it under the project's licence. It is conventionally recorded as a `Signed-off-by` line on each commit. It is not a licence, and it grants no patent rights. See the [Linux Foundation's guidance](https://bestpractices.linuxfoundation.org/ip/contribution-mechanisms-dco.html).

**Patents in code.** The RAND-RF, W3C and OWF patent modes cover specifications only, and each says so. The patent position for code comes from the code licence: Apache 2.0 and MPL 2.0 contain express contributor patent grants, MIT contains none. Where a WG needs to know, read the licence text.

**Identify licences in files.** Add an [SPDX identifier](https://spdx.dev/learn/handling-license-info/) such as `SPDX-License-Identifier: Apache-2.0` to each file, so the licence of every file is unambiguous.

## Datasets

Datasets follow Appendix A governance. Data contributions are subject to the licence the WG selected:

| Licence | In short |
| --- | --- |
| [**CDLA-Permissive-1.0**](https://spdx.org/licenses/CDLA-Permissive-1.0.html) | Permissive. The [CDLA site](https://cdla.dev/version-1-0-license-agreements/) recommends that new collaborations consider [CDLA-Permissive-2.0](https://cdla.dev/permissive-2-0/). |
| [**CC0 1.0**](https://creativecommons.org/publicdomain/zero/1.0/legalcode) | Public-domain dedication with a fallback licence. |
| [**Open Use of Data Agreement**](https://spdx.org/licenses/O-UDA-1.0.html) | Short and permissive, with attribution and liability terms passed downstream. |
| [**CDLA-Sharing-1.0**](https://spdx.org/licenses/CDLA-Sharing-1.0.html) | Copyleft-style: shared data, including modifications, is shared under the same agreement. |
| [**Computational Use of Data Agreement**](https://spdx.org/licenses/C-UDA-1.0.html) | Limits use of the data to computational use. |
| Another named licence | As the charter states. |

A dataset **may not be a required element** of an Approved Deliverable specification.

If a project wants a licence the template does not list, the charter selects it under "Other" and names it. That is a project decision made when the charter is completed, not something a joining member negotiates. All licence and policy links are collected in [Licences, policies and training](licences-and-resources.md).
