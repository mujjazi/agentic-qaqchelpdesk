# Roadmap

This roadmap shows how the QA/QC Helpdesk practice app will grow. We add new
testing areas step by step, so learners can build skills gradually.

> Plans may change based on community feedback. Want to help with a phase?
> Look for issues labeled with the matching track.

## Testing Areas

### Functional Testing

| Area | What learners practice | Status |
|---|---|---|
| UI testing | Login, ticket forms, filters, pagination | ✅ Available |
| API testing | REST endpoints, status codes, validation | ✅ Available |
| Business rules | Status workflow, roles and permissions, SLA rules | ✅ Available |
| Regression testing | Re-testing after bug fixes are merged | 🔜 Next |
| Test automation | Turning validated test cases into automated tests | 🔜 Next |
| Integration testing | Notifications, file attachments, external services | 🗓️ Planned |

### Non-Functional Testing

| Area | What learners practice | Status |
|---|---|---|
| Security | Authentication, access control, input handling | ✅ Available |
| Accessibility | Keyboard navigation, screen readers, color contrast (WCAG) | 🗓️ Planned |
| Performance | Load testing, response times with large data sets | 🗓️ Planned |
| Usability | Clarity of error messages and user flows | 🗓️ Planned |
| Compatibility | Different browsers, screen sizes and mobile | 🗓️ Planned |
| Reliability | Error handling, restarts, invalid data | 🗓️ Planned |
| Data migration | Upgrading the app and database without losing data | 🗓️ Planned |

## Phases

### Phase 0: Foundation (current)

- Practice app with intentional bugs
- Product spec as the test oracle
- First challenge: login and ticket creation
- One-click sandbox with GitHub Codespaces

### Phase 1: Test, Report, Fix

- More functional challenges: roles, workflow, API
- Volunteers fix reported bugs through pull requests
- Automated tests run on every pull request as status checks
- Regression testing challenges after fixes

### Phase 2: Non-Functional Testing

- Accessibility challenge
- Performance challenge with a large seeded data set
- Compatibility challenge across browsers and devices
- Security challenge with a focus on safe testing practices

### Phase 3: Migrations and Releases

- Move the app to a real database
- Release version 2 with database changes
- Challenges on testing migrations, rollbacks and data integrity

### Phase 4: Community

- Testathons: timed team challenges
- Contributor showcase
- Prompt library for agentic testing

### Evals (alongside every phase)

Measuring AI agents is part of everything we do. See [Evals](docs/evals.md).

| Stage | What | Status |
|---|---|---|
| 1. Eval record | Every AI-assisted contribution says which model it used and how it did | 🔜 Next |
| 2. Scoring script | Computes precision, recall and false alarms for a submission | 🗓️ Planned |
| 3. Model comparison | Compare free and paid models on the same challenge, with the cost per real bug | 🗓️ Planned |
| 4. Re-runs and leaderboard | Re-run each new model on past challenges and publish results | 🗓️ Planned |
| 5. Routing | Try cheap checks first and stronger models only for hard cases | 🗓️ Planned |
