# Justice Without Barriers

**Public website:** [justicewithoutbarriers.com](https://justicewithoutbarriers.com/)

An independent, MIT-licensed public-interest software project for people preparing to seek legal help or navigate court self-help resources. Early prototype (task-led navigation, learning hub, printable workbooks and community review), with New York, Florida and nationwide U.S. resource coverage.

## What it does
- Provides 20 plain-language, downloadable New York and Florida consumer guides on family law, eviction, deposits, debt collection, small claims, court costs and finding the right court. Each includes preparation steps, documents to gather privately, questions and authoritative links. No individualized advice or deadline calculation.
- Builds a printable, downloadable preparation checklist for general, family, housing or consumer debt matters.
- Links to court resources, national legal aid and topic-specific federal information.
- Tracks completion during the current page session; no account or case details required.
- Works without external software dependencies; the interface uses plain HTML, CSS and JavaScript.

It does not give legal advice, choose forms, calculate legal deadlines, determine rights or eligibility, file documents, or establish an attorney-client relationship. Users should confirm requirements directly with their court or a qualified legal professional. The Florida and New York resources are not comprehensive guides to state law. This is not affiliated with a court or legal aid provider.

## Hosting
The source is a static site suitable for GitHub Pages: configure deployment from the main branch and root folder. No build required.

## Run locally
Download or clone the repository and open `index.html` in a browser. To serve it locally, run `python -m http.server 8000` from the repository and visit http://localhost:8000. No server is required for the application itself.

## Reuse in other software
The toolkit also exports `getGuides(state, topic)` and `guideText(guide)` from `guides.js`, and `searchTerms(query, category)`, `getMaps(state, topic)` and `getLearnResources(state, topic, kind)` from `learn.js`. The guidance is source-linked general information and does not assess the user’s circumstances. The toolkit includes a versioned preparation-plan JSON format and a zero-dependency Node.js library. Developers can use the same checklist and resource selection as the browser tool without using the website.

```js
const { createPreparationPlan } = require('./lib.js');
const plan = createPreparationPlan({ jurisdiction: 'fl', topic: 'housing' });
console.log(plan.resources);
```

Command-line examples (run from the repository):

```sh
node cli.js --list
node cli.js --jurisdiction ny --topic family --format text
node cli.js --jurisdiction fl --topic housing --format json
```

The output includes schemaVersion, jurisdiction, topic, a disclaimer, checklist tasks and labelled source links including the recorded verification date. Invalid options fail clearly instead of silently selecting another jurisdiction. This is a local library and CLI, not a hosted API, and the package has not been published to npm. 

## Tests
Run `npm test` using Node.js 18 or newer. No package installation required. Tests cover the browser's core logic, developer library, CLI behavior, guide completeness, dictionary search and process map and resource boundaries. Guide links and information were checked against the linked court, state agency and federal resources on 2026-12-26; independent legal review is still recommended.

## Privacy and security
The application holds checklist selections, map navigation, resource filters and dictionary searches in browser memory only. It does not use cookies, local storage, analytics, user accounts, file uploads or an external API. It generates the checklist locally. Hosting services may process standard access logs. External resource links are third-party sites with their own privacy practices. Do not submit client or personal information to public GitHub issues.

## Source policy
Official links were checked on 2026-12-26:
- [NY Courts DIY forms](https://www.nycourts.gov/help/diy-forms)
- [NY Courts clerk guidance](https://www.nycourts.gov/help/representing-yourself-court/how-clerks-office-can-help)
- [Florida Courts Help](https://help.flcourts.gov/about-florida-courts-help)
- [Florida self-help directory](https://help.flcourts.gov/Self-Help-Centers-Near-You)

- [New York courts lawyer finder](https://www.nycourts.gov/help/representing-yourself-court/find-lawyer)
- [Florida Bar referral](https://www.floridabar.org/public/lrs/)
- [Legal Services Corporation civil legal aid locator](https://www.lsc.gov/about-lsc/what-legal-aid/i-need-legal-help)
- [HUD counseling resources](https://www.hud.gov/hud-partners/single-family-about-housing-counseling/)
- [CFPB debt collection resources](https://www.consumerfinance.gov/consumer-tools/debt-collection/)

## Contributing and roadmap
See [CONTRIBUTING.md](CONTRIBUTING.md) for source review, privacy and contribution instructions. Report broken links, accessibility issues or software defects through GitHub Issues, without case information. Proposed changes should include official sources for any new legal resource and tests for new logic. Planned work: broader resource coverage, usability feedback from consenting volunteers, additional accessibility testing and a review process for resource updates. No adoption or institutional endorsement is claimed. The maintainer should review and approve legal content before broader distribution.

## License
MIT; see LICENSE.



### v0.5 — Learning hub
- Eight interactive, sourced educational process maps in New York and Florida: divorce, eviction, consumer debt and small claims; five stages each, with questions and links.
- Searchable dictionary with 63 plain-language legal terms, category filters and contextual examples.
- Separate filterable directory with 24 resource records, including statewide legal aid, local court information and consumer protection.
- Mission and privacy principles. Browser-only interactions, no accounts or case records.
- Source links reviewed December 26, 2026. Content is general educational material, not individual legal advice, a deadline calculator, or a substitute for official instructions. Independent legal review and continued link maintenance are welcome.

### v0.6 — Court preparation and community support
- Five three-page printable PDF workbooks: general hearing, family, housing, consumer debt and small claims. Download from the website; keep completed worksheets offline. These are private organizers, not court forms.
- Urgent legal aid shortcuts by state and frequently asked questions.
- Public [independent legal review invitation](https://github.com/KayaniLaw/openjustice-toolkit/issues/1) and [review policy](REVIEW_POLICY.md). No independent review is represented as completed.
- Transparent future sponsorship policy; funding is not currently enabled. The toolkit remains free.
- Rebuild the PDFs with `python make-workbooks.py` (optional ReportLab dependency; the built files are already included).

### Task-led website redesign
- Clear entry points for legal guides, court preparation, legal aid and the dictionary.
- Explicit state choice; no default to New York. State-specific content is separated from nationwide resources.
- Canonical website URL and refreshed downloadable workbooks.

### Accessibility and professional resources
- Larger text, session-only text-size preference, improved navigation, and issue-based consumer shortcuts.
- First court visit, language and disability assistance, and official forms / fees.
- Dedicated professional section with official legal research starting points, searchable guide register, deep links and CSV export. Independent legal review remains pending.

### Consumer-first navigation and early legal help
- Five central navigation choices, with a separate professional hub.
- Immediate routes to free legal assistance, urgent court-paper guidance and hearing preparation.
- State-specific legal aid, volunteer lawyer resources, court fee waiver links and urgent referrals; both-state filterable directory independent of guide selection.
- Plain-language court-document explanations and professional volunteer links. Eligibility, availability and legal requirements must be confirmed; independent legal review remains pending.

### County-first legal help and visible mission
- About us in main navigation and homepage mission link.
- All 129 counties, each with at least one source-checked provider referral and statewide search routes. Visible pre-intake checklist and sample phone script. No case data collected; provider eligibility and scope must be confirmed.
