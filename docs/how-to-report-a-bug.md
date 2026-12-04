# How to Report a Bug

A good bug report helps someone else understand and fix the problem quickly.
Learning to write one is one of the most valuable skills in QA.

## Before You Report

1. **Check the [spec](SPEC.md).** A bug is behavior that differs from the spec,
   not just something you don't like. If the spec doesn't cover it, report it
   anyway and say so. Gaps in the spec are useful findings too.
2. **Reproduce it.** Try at least twice. Reset the data first with
   `curl -X POST http://localhost:3000/api/reset`.
3. **Search existing issues.** If someone already reported it, add a comment
   with any new details instead of opening a duplicate.

## Writing the Report

Go to **Issues → New issue → Bug report** and fill in every section.

| Section | Tips |
|---|---|
| **Title** | Short and specific. Say what is wrong and where. |
| **Description** | One or two sentences. |
| **Spec reference** | Which spec rule is broken, with a link to that section. |
| **Steps to reproduce** | Numbered steps that anyone can follow, including the account used. |
| **Expected behavior** | What the spec says should happen. |
| **Actual behavior** | What actually happened. Include status codes and error messages. |
| **Severity** | How bad is it? See the table below. |
| **Evidence** | Screenshots, screen recordings, API requests and responses. |

### Severity Levels

| Severity | Meaning | Example |
|---|---|---|
| Critical | Security problem, data loss, or a core feature completely broken | Logging in without the correct password |
| High | Major feature broken with no easy workaround | Tickets missing from the list |
| Medium | Feature works incorrectly but has a workaround | Search only works with exact capitalization |
| Low | Cosmetic or minor problem | Typo in a message |

### Good vs. Weak Titles

| Weak | Good |
|---|---|
| View button broken | Clicking "View" seems to do nothing because ticket details open off-screen |
| Login bug | Login succeeds with a partial password |
| Search not working | Ticket search is case-sensitive |

## Example Bug Report

```markdown
Title: [Bug]: Clicking "View" seems to do nothing because ticket details open off-screen

## Description
After clicking "View" on a ticket, nothing visible happens. The details are
added at the bottom of the page and the page does not scroll to them.

## Spec Reference
Not covered by the spec (usability).

## Steps to Reproduce
1. Log in as admin@qahelpdesk.test / Admin@123
2. In the Tickets table, click "View" on any ticket
3. Look at the screen without scrolling

## Expected Behavior
The ticket details are immediately visible.

## Actual Behavior
Nothing appears to change. The details are only visible after scrolling down.

## Severity
Medium

## Environment
- OS: macOS 15
- Browser: Chrome 1xx
- App version: v0.1
```

## Rules

- **One bug per issue.** Several bugs in one issue are hard to track and fix.
- **Facts, not opinions.** Describe what happened, not who caused it.
- **Mention if an agent helped** find the bug, and confirm you reproduced it
  yourself. Agents sometimes report bugs that don't exist.
- **Security bugs in this practice app are intentional.** Report them as normal
  issues. Never test security issues on real websites without permission.
