# qa2ai: Agentic Testing Community

[![Quality Checks](https://github.com/qaqc-helpdesk/qa2ai/actions/workflows/quality-checks.yml/badge.svg)](https://github.com/qaqc-helpdesk/qa2ai/actions/workflows/quality-checks.yml)

Welcome! 👋 **qa2ai** (QA to AI) is a community platform by QA/QC Helpdesk where
QA professionals practice **Agentic Testing**: using AI agents to explore
applications and draft tests, while relying on human judgment to validate
quality.

Whether you are new to test automation or an experienced QA lead, you can learn,
practice, and contribute here. Everything is free.

## What You'll Learn

| Area | Skills |
|---|---|
| 🧪 **Testing** | Test design, functional and non-functional testing, API testing, bug reporting |
| 🌐 **Open source and GitHub** | Issues, forks, branches, pull requests, code reviews |
| 🤖 **Working with AI agents** | Prompting agents, spotting their mistakes, validating their output |
| 📏 **Evals** | Measuring whether an agent is right: precision, recall, cost and comparing models |

New to GitHub? Start with [GitHub Basics](docs/github-basics.md). Need an AI
tool? See [Free AI Tools](docs/ai-tools.md), including free packs for students.

## Why Agentic Testing?

AI agents can speed up test design and automation. They can also produce tests
that look correct but miss risks, assert the wrong behavior, or create false
confidence. This community focuses on the skill that matters most: **working
with agents while keeping humans accountable for quality**.

## The Day-1 User Journey

Our practice app is the **QA/QC Helpdesk**, a small support-ticket system with
login, roles, tickets, comments and a dashboard.

> ⚠️ The app contains **intentional bugs**. Your job is to find them with the help
> of an AI agent, and to prove which ones are real.

1. **Run the sample app**

   **Easiest: GitHub Codespaces (no setup needed)**

   [![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/qaqc-helpdesk/qa2ai)

   Click the button, wait for the codespace to start, and the app opens in a
   new browser tab. You get your own private copy, so you can't break anyone
   else's data. Codespaces is free within your GitHub account's monthly
   allowance. Stop your codespace when you're done to save hours.

   **Or run it on your computer.** You need [Node.js](https://nodejs.org/) 26 or newer. No other dependencies.

   ```bash
   git clone https://github.com/qaqc-helpdesk/qa2ai.git
   cd qa2ai
   npm start
   ```

   Or with Docker:

   ```bash
   docker build -t qa2ai .
   docker run -p 3000:3000 qa2ai
   ```

   Open <http://localhost:3000>. Test accounts are listed in the
   [spec](docs/SPEC.md#test-accounts).

2. **Use an agent to generate tests**

   Read the [product spec](docs/SPEC.md), then pick a challenge, starting with
   [Challenge 01](docs/challenge-01-login-tickets.md). Give the relevant spec
   sections to your AI agent and ask it to draft test cases. Any agent works,
   including [free ones](docs/ai-tools.md).

3. **Validate the tests**

   - Compare every test case against the spec, not against what the app does.
   - Remove weak, duplicated or misleading tests.
   - Add edge cases the agent missed.
   - Run the tests and record pass or fail.

4. **Report bugs and submit a pull request**

   Open a GitHub issue for each bug you find (see
   [How to Report a Bug](docs/how-to-report-a-bug.md)), then open a PR with
   your test cases. Tick the AI agent box in the PR checklist if an agent
   helped.

## Repository Layout

```text
app/src/       Backend API (Node.js, no dependencies)
app/public/    Frontend (HTML, CSS, JavaScript)
docs/SPEC.md   How the app should behave (the test oracle)
docs/          Challenges and guides
.pre-commit-config.yaml  Automatic quality checks (prek)
challenges/    Volunteer submissions
contributors/  Introduce yourself here (your first PR)
prompts/       Shared AI prompts and what they got wrong
```

## Getting Involved

- See the [Roadmap](ROADMAP.md) for upcoming functional and non-functional testing challenges.
- Read the [Contributing Guide](CONTRIBUTING.md).
- Learn how our automated [Quality Checks](docs/quality-checks.md) work.
- Learn how we measure AI agents: [Evals](docs/evals.md).
- New here? Add your intro in [contributors/](contributors/README.md) as your
  first pull request.
- Look for issues labeled `good first issue`.
- Have an idea for tests, agent skills, GitHub Actions or checks? See
  [Ideas Welcome](CONTRIBUTING.md#ideas-welcome) and open an **Idea** issue.
- Found a bug in the app? That's the point! Report it with the [bug report template](.github/ISSUE_TEMPLATE/bug_report.md).

## Community Principles

- Learn openly and help others learn.
- Treat AI output as a draft, not as proof.
- Keep human review and QA validation at the center of every contribution.
