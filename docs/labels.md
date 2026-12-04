# Labels

Labels help everyone find work, understand an issue at a glance, and track
quality. Labeling is a real-world triage skill, so we use labels the way
professional QA teams do.

Only maintainers can add labels. When you open an issue or PR, a maintainer
will label it during triage.

## Label Groups

| Group | Labels | Use |
|---|---|---|
| **Type** | `bug`, `enhancement`, `documentation`, `question`, `spec-gap`, `challenge-submission` | What kind of issue or PR this is |
| **Track** | `qa`, `dev`, `docs`, `agent-ops` | Which volunteer track the work belongs to |
| **Testing area** | `functional`, `api`, `ui`, `security`, `accessibility`, `usability`, `performance` | What kind of testing found or covers it |
| **Severity** | `severity: critical`, `severity: high`, `severity: medium`, `severity: low` | How serious a bug is |
| **Agent workflow** | `agent-drafted`, `needs-qa-validation`, `qa-validated` | Where AI-generated work is in the review process |
| **Status** | `needs-triage`, `good first issue`, `help wanted`, `blocked`, `duplicate`, `not-a-bug`, `invalid`, `wontfix` | What happens next |

## How a Bug Report Is Labeled

1. A tester opens a bug report. It gets `bug` and `needs-triage` automatically.
2. A maintainer triages it:
   - Confirms it against the spec. If it works as specified, it gets
     `not-a-bug`. If the spec is unclear, it gets `spec-gap`.
   - Adds a **severity**, a **testing area** and a **track**.
   - Removes `needs-triage`.
   - Adds `good first issue` if it's a good fix for a newcomer.

## How an AI-Assisted PR Is Labeled

1. The contributor ticks the AI agent box in the PR checklist.
2. A maintainer adds `agent-drafted` and `needs-qa-validation`.
3. A QA reviewer validates the work, then swaps `needs-qa-validation` for
   `qa-validated`.
4. The PR can be merged.

## Spec Gap vs. Bug

| The app... | Label |
|---|---|
| Breaks a rule in the spec | `bug` |
| Does something the spec doesn't mention, and it seems wrong | `bug` + `spec-gap` |
| Matches the spec, but the spec seems wrong | `spec-gap` |
| Matches the spec | `not-a-bug` |

## For Maintainers

Labels are defined in [`.github/labels.yml`](../.github/labels.yml). To add or
change a label, edit that file and merge the change. The **Sync Labels**
workflow updates the labels on GitHub automatically. You can also run it by
hand from the **Actions** tab.
