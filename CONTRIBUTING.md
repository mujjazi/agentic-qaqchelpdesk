# Contributing

Thank you for volunteering! 🎉 This guide explains how to find work, use AI
agents responsibly, and submit changes.

New to GitHub? Read [GitHub Basics](docs/github-basics.md) first.

## Agent Policy

AI agents are welcome, but people remain responsible for every contribution.

1. **AI can draft, humans must review.** A human must review every line of
   agent-generated code, tests, and documentation before it is submitted.
2. **QA must validate AI test cases before merging.** A QA reviewer must confirm
   that AI-generated tests are correct, meaningful, and reliable.
3. **Label AI-generated PRs with `agent-drafted`.** If an AI agent drafted any
   part of a pull request, say so in the PR checklist. A maintainer will add
   the label.

## Which AI Tools Can I Use?

Any AI agent or chat tool works, and you don't need to pay for anything. Free
options include GitHub Copilot Free, the Claude and Gemini free plans, and local
models. Students and teachers can get GitHub Copilot Pro free.

See [Free AI Tools](docs/ai-tools.md) for the full list and how to apply for
free packs.

## Reporting Bugs

Found a bug in the practice app? Read
[How to Report a Bug](docs/how-to-report-a-bug.md), then use the **Bug report**
issue template. A maintainer will [label](docs/labels.md) it.

## Claiming an Issue

1. Browse open issues. If this is your first contribution, start with issues
   labeled `good first issue`.
2. Comment on the issue to say you would like to work on it.
3. Wait for a maintainer to assign the issue to you.
4. If you can no longer work on it, comment so someone else can claim it.

Please work on only one or two issues at a time.

## Making a Contribution

1. Fork the repository and create a branch:

   ```bash
   git checkout -b your-branch-name
   ```

2. Make your changes.
3. Test your changes locally. Run `npm install` once to turn on the automatic
   [quality checks](docs/quality-checks.md), or run `npm run lint` at any time.
4. If you used an AI agent, review all of its output yourself.
5. Commit with a clear message.
6. Push your branch and open a pull request.
7. Complete the pull request checklist.
8. If an agent helped draft the PR, tick the box in the checklist.

## Reviews

Maintainers will review your PR. Pull requests with AI-generated tests also need
QA validation before they can be merged.

## Getting Help

If you are stuck, ask a question in the issue or pull request. Every question is
welcome.
