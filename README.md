# JDF Membership Agreement: Staff Guide

> **Status: DRAFT, 21 December 2026.** First pass. Not reviewed by LF Legal or the JDF General Manager. Not legal advice: the executed agreement governs.

An interactive guide for Linux Foundation and JDF staff to the Joint Development Foundation Membership Agreement Package. It breaks the package down from the top into six categories; each subcategory opens with the **mandatory requirements** and the clause they come from.

Built with Docusaurus 3, with the same structure and look as the [Appia Membership Support guide](https://github.com/appia-foundation/Membership-Support).

## Layout

| Path | Contents |
| --- | --- |
| `src/pages/index.js` | Front cover: "Before anything is signed" rules, topic finder, request checker, categories |
| `docs/getting-started.md` | How to use the guide |
| `src/data/rules.js`, `src/components/RuleCards` | The eight rules and their pop-up detail (home page) |
| `docs/joining/` | 1. Package, project fields, levels, who can join, signing |
| `docs/governance/` | 2. Steering Committee, decisions, term and withdrawal, changing the agreement |
| `docs/ip/` | 3. Contributions, copyright, patent modes, exclusions, code and data |
| `docs/working-groups/` | 4. Charters and joining, specification modes, lifecycle, non-members |
| `docs/legal/` | 5. Confidentiality, antitrust/export/conduct, marks, warranties and law |
| `docs/fees/` | 6. Project Sponsorship Agreement |
| `docs/emails/` | Standard replies (Copy buttons added automatically) |
| `docs/reference/` | Request checker, FAQ, real cases, glossary, open questions, versions |
| `src/data/requests.js` | Data for the request checker (home page and reference page) |
| `src/components/` | `Requirements` (Must panel), `RequestChecker`, `Glossary`, `QuickGuide`, `Checklist` |
| `static/files/` | The JDF v5.0.1 template PDF |

## Working locally

```bash
npm install
npm start       # http://localhost:3000/JDF-membership-agreement/
npm run build   # static output in build/
```

Broken internal links fail the build.

## Publishing

Every push to `main` builds and deploys to GitHub Pages via `.github/workflows/deploy.yml`. In the repository settings, under Pages, set the source to **GitHub Actions**. The site is then at https://seanmcilroy29.github.io/JDF-membership-agreement/.

### Moving to the JDF repository

In `docusaurus.config.js` change `url`, `baseUrl`, `organizationName`, `projectName` and `REPO`. Nothing else is tied to the placeholder repository.

## Conventions

- British English, UK dates. Clause numbers are v5.0.1 unless stated.
- **Must** panels list requirements from the agreement text; items labelled *Practice* are working practice, not text.
- **[TO CONFIRM]** marks anything not agreed; all are listed in `docs/reference/open-questions.md`. Update both together.
- Real cases are anonymised. Do not add names of member organisations' representatives.
- The draft banner is added in `src/theme/DocItem/Content/index.js`. Remove it when approved.
- Brand colours are in one block at the top of `src/css/custom.css` (working values, **TO CONFIRM**). The JDF logo is loaded from jointdevelopment.org.
