# Quality Checks: Pre-Commit Hooks and CI

This project checks every change automatically, both on your computer before
you commit and on GitHub before a pull request is merged. Learning these tools
is part of the practice: they are common in real QA and DevOps teams.

## Why This Matters for Testers

Quality isn't only about testing the finished app. Good teams **shift left**:
they catch problems as early and as cheaply as possible.

| Where | Tool | When it runs | What it catches |
|---|---|---|---|
| Your computer | **prek** (pre-commit hooks) | Every `git commit` | Formatting, broken files, accidental secrets |
| GitHub | **GitHub Actions** (CI) | Every push and pull request | The same checks, for everyone |

The closer to the developer a problem is caught, the cheaper it is to fix.

## prek

[prek](https://github.com/j178/prek) is a fast tool that runs checks
("hooks") before each commit. It is compatible with the popular
[pre-commit](https://pre-commit.com) framework, and uses the same
`.pre-commit-config.yaml` file.

### Setup

Running `npm install` installs prek and connects it to git automatically.
In GitHub Codespaces this happens for you.

```bash
npm install
```

### Daily Use

You don't need to do anything. When you run `git commit`, prek checks the files
you changed:

```text
trim trailing whitespace.................................................Passed
check yaml...............................................................Passed
Markdown lint............................................................Failed
- hook id: markdownlint
  docs/example.md:2:1 error MD018/no-missing-space-atx No space after hash ...
```

If a check fails, the commit is stopped. Fix the problem, run `git add` again
and commit again. Some hooks, like trailing whitespace, fix the files for you.
Just `git add` them and commit again.

### Useful Commands

| Command | What it does |
|---|---|
| `npm run lint` | Run all checks on all files |
| `npx prek run` | Run all checks on staged files only |
| `npx prek run markdownlint --all-files` | Run one check |
| `npx prek install` | Reconnect the hooks to git |

## What We Check

| Check | Why |
|---|---|
| Trailing whitespace, end of file | Keeps diffs clean and easy to review |
| YAML and JSON syntax | Broken config files break the build |
| Merge conflict markers | Stops half-resolved merges being committed |
| Large files | Keeps the repo small and fast to clone |
| Private keys | Stops secrets being leaked |
| Markdown lint | Consistent, readable documentation |
| JavaScript syntax | Catches syntax errors before the app is run |
| Private admin files | Stops private files, like answer keys, being committed |

The rules live in [`.pre-commit-config.yaml`](../.pre-commit-config.yaml).

## GitHub Actions (CI)

The [Quality Checks workflow](../.github/workflows/quality-checks.yml) runs
`npm run lint` on GitHub for every push and pull request. Its result shows up
as a **status check** on your PR:

- ✅ Green: all checks passed.
- ❌ Red: click **Details** to see which check failed and why.

Hooks on your computer can be skipped, but CI can't. That is why we run both.

## Try It Yourself

1. Create a file `docs/practice.md` containing `#No space after hash`.
2. Run `git add docs/practice.md` and `git commit -m "Practice"`.
3. Read the error, fix the file, and commit again.
4. Delete the file when you're done.

## Coming Later

As the project grows, we'll add more automated checks, such as unit tests, API
tests and end-to-end tests that run against the app on every pull request. See
the [Roadmap](../ROADMAP.md).
