# OpenJustice Toolkit

An independent, MIT-licensed public-interest software project for people preparing to seek legal help or navigate court self-help resources. Early prototype (v0.1), focused on New York and Florida.

## What it does
- Builds a printable, downloadable preparation checklist for general, family, housing or consumer debt matters.
- Links to official court resources for the selected jurisdiction.
- Tracks completion during the current page session; no account or case details required.
- Works without external software dependencies; the interface uses plain HTML, CSS and JavaScript.

It does not give legal advice, choose forms, calculate legal deadlines, determine rights or eligibility, file documents, or establish an attorney-client relationship. Users should confirm requirements directly with their court or a qualified legal professional. The Florida links are primarily family law resources, not a comprehensive guide to housing or debt law. This is not affiliated with a court or legal aid provider.

## Run locally
Download or clone the repository and open `index.html` in a browser. To serve it locally, run `python -m http.server 8000` from the repository and visit http://localhost:8000. No server is required for the application itself.

## Tests
Run `node --test toolkit.test.js` using Node.js 18 or newer. No package installation required.

## Privacy and security
The application asks only for jurisdiction and issue category, and holds checked items in memory. It does not use cookies, local storage, analytics, user accounts, file uploads or an external API. It generates the checklist locally. External court links are third-party sites with their own privacy practices. Do not submit client or personal information to public GitHub issues.

## Source policy
Official links were checked on 2026-12-26:
- [NY Courts DIY forms](https://www.nycourts.gov/help/diy-forms)
- [NY Courts clerk guidance](https://www.nycourts.gov/help/representing-yourself-court/how-clerks-office-can-help)
- [Florida Courts Help](https://help.flcourts.gov/about-florida-courts-help)
- [Florida self-help directory](https://help.flcourts.gov/Self-Help-Centers-Near-You)

## Contributing and roadmap
Report broken links, accessibility issues or software defects through GitHub Issues, without case information. Proposed changes should include official sources for any new legal resource and tests for new logic. Planned work: broader resource coverage, usability feedback from consenting volunteers, additional accessibility testing and a review process for resource updates. No adoption or institutional endorsement is claimed. The maintainer should review and approve legal content before broader distribution.

## License
MIT; see LICENSE.

