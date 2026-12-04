# GitHub Basics for Contributors

New to GitHub? This guide walks you through everything you need to contribute.
You can do most steps in the browser, without installing anything.

## Key Terms

| Term | Meaning |
|---|---|
| **Repository (repo)** | A project folder with all its files and history. |
| **Issue** | A bug report, task or question. |
| **Fork** | Your own copy of someone else's repo, under your account. |
| **Branch** | A separate line of work, so your changes don't affect the main version. |
| **Commit** | A saved set of changes with a message describing them. |
| **Pull request (PR)** | A request to add your changes to the main repo. |
| **Review** | Feedback on a PR from maintainers or other contributors. |
| **Merge** | Adding the approved changes to the main repo. |

## 1. Set Up Your Account

1. Create a free account at [github.com](https://github.com).
2. **Protect your email:** go to **Settings → Emails** and turn on **Keep my
   email address private**. Your commits will then use a private GitHub
   address.
3. **Turn on two-factor authentication** in **Settings → Password and
   authentication**.
4. Students and teachers: get free tools, including GitHub Copilot Pro. See
   [Free AI Tools](ai-tools.md#free-packs-for-students-and-teachers).

## 2. Report a Bug or Claim a Task

- **Report a bug:** see [How to Report a Bug](how-to-report-a-bug.md).
- **Claim a task:** find an issue labeled `good first issue`, comment
  "I'd like to work on this", and wait for a maintainer to assign it to you.

## 3. Make a Contribution

### Option A: In the Browser (Easiest)

1. Open the repo and click **Fork** (top right). This creates your copy.
2. In **your fork**, click **Code → Codespaces → Create codespace on main**.
   The app starts automatically.
3. In the codespace terminal, create a branch:

   ```bash
   git checkout -b fix/short-description
   ```

4. Make your changes and test them.
5. Commit and push:

   ```bash
   git add .
   git commit -m "Fix: ticket details are not visible after clicking View"
   git push -u origin fix/short-description
   ```

6. Go to your fork on GitHub. Click **Compare & pull request**.

### Option B: On Your Computer

1. Install [Git](https://git-scm.com/downloads) and
   [Node.js](https://nodejs.org/) 26 or newer.
2. Fork the repo, then clone **your fork**:

   ```bash
   git clone https://github.com/YOUR-USERNAME/agentic-qaqchelpdesk.git
   cd agentic-qaqchelpdesk
   ```

3. Follow steps 3–6 from Option A. Run the app with `npm start`.

## 4. Open a Good Pull Request

- **Title:** say what the PR does, e.g. "Add test cases for Challenge 01".
- **Link the issue:** write `Closes #12` in the description. The issue closes
  automatically when the PR is merged.
- **Complete the checklist** in the PR template.
- **Used an AI agent?** Tick the box in the checklist. A maintainer will add the
  `agent-drafted` label.
- **Keep it small.** One issue per PR is easier to review.

## 5. Respond to Reviews

- Reviewers may ask for changes. This is normal and part of learning.
- Make the changes in the same branch, then commit and push again. The PR
  updates automatically.
- Reply to each comment so the reviewer knows it's handled.
- Be patient and polite. Reviewers are volunteers too.

## 6. Keep Your Fork Up to Date

Before starting new work, sync your fork: on your fork's GitHub page, click
**Sync fork → Update branch**. Then pull the changes:

```bash
git checkout main
git pull
```

## Useful Links

- [GitHub Skills](https://skills.github.com): free interactive courses
- [GitHub Docs: Contributing to a project](https://docs.github.com/en/get-started/exploring-projects-on-github/contributing-to-a-project)
- [First Contributions](https://github.com/firstcontributions/first-contributions):
  practice your first PR
