# Evals: Measuring What AI Agents Do

An AI agent that produces test cases can look convincing and still be wrong.
This project is about telling the difference. An **eval** is how you do it: a
way to measure whether an agent's output achieves the outcome you wanted.

> **The habit:** don't say "the agent did a good job". Say how you know.

## What Is an Eval?

An eval has three parts:

1. **An outcome** you care about, for example "find the real bugs in login".
2. **A source of truth** to compare against, like our
   [spec](SPEC.md) and the planted bugs.
3. **A measure**, so the result is a number and not an opinion.

Everything we do here can be turned into an eval. The practice app is a small
benchmark: we know what it should do, and we know where it doesn't.

## Why It Matters

- Agents are cheap to run, so the real cost is **trusting the wrong output**.
- New models appear every few weeks. Without evals you can't tell whether a new
  model is better for your task, or just newer.
- The biggest model isn't always the best choice. A smaller or free model may
  reach the same result for much less. You only know by measuring.
- Not every task needs an AI. A plain script is often cheaper and more
  reliable. Evals show you which tasks are which.

## What We Measure

| Measure | How to calculate it | What it tells you |
|---|---|---|
| **Precision** | valid test cases ÷ test cases the agent produced | How much of the output is worth keeping |
| **Recall** | real bugs found ÷ real bugs in the app | How much the agent missed. Admins check this against the answer key. |
| **False alarms** | reported bugs that were actually correct behavior | How much reviewer time it wastes |
| **Cost** | tokens, minutes or money spent | What the result cost |
| **Cost per real bug** | cost ÷ real bugs found | The number to compare tools and models by |

**Valid** means: based on the spec, correct, and not a duplicate. Decide this
from the spec, not from what the app does.

### Worked Example

An agent drafted **20 test cases** for login and ticket creation.

- You kept **14** after checking them against the spec. Precision = 14 ÷ 20 = **70%**.
- Running them found **3 real bugs** and **1 false alarm**.
- The app has 8 planted bugs in those areas. Recall = 3 ÷ 8 = **38%**.
- It took 12 minutes on a free plan.

That's more useful than "the agent was okay". It also gives you something to
improve on.

## The Eval Record

Every AI-assisted contribution includes a short record. Copy this into your PR
description or your challenge submission:

```markdown
## Eval record

- **Outcome I aimed for:**
- **Tool and model:**
- **Prompt:** (link or paste)
- **Test cases produced / kept:** ___ / ___  (precision: ___%)
- **Real bugs found / false alarms:** ___ / ___
- **Cost or time:** (tokens, minutes, free tier)
- **What the agent got wrong, invented or missed:**
- **What I would change next time:**
```

Not sure about a number? Write "not sure" and explain. An honest estimate beats
a made-up one. A maintainer will check the recall against the answer key.

## How to Run a Fair Eval

- **Use the same prompt and the same spec** when you compare two tools.
- **Run it more than once.** AI output varies. Three runs tell you more than
  one.
- **Count, don't judge.** Decide what "valid" means before you look at results.
- **Keep the model and version** in your record. Results change when models do.
- **Be honest about small samples.** Ten test cases don't prove much. Say so.

## Levels

| Level | What to do |
|---|---|
| 🟢 Beginner | Fill in the eval record for your submission. Count what the agent got right and wrong. |
| 🟡 Intermediate | Compare two models on the same challenge and report precision and cost. |
| 🔴 Advanced | Build a scoring script, a check that runs on every PR, or a routing idea: use a cheap model first and a stronger one only for hard cases. |

## Ideas to Build

Open an **Idea** issue for any of these:

- A **scoring script** that takes a list of reported bugs and computes
  precision, recall and false alarms
- A **model comparison** on Challenge 01, with the cost per real bug found
- A **"new model" re-run**: whenever a new model appears, run it on the same
  challenges and record the result
- **Routing:** try a cheap or free model first, and a stronger one only when
  the cheap one isn't sure
- **Plain-script checks** that replace an AI check where a script is enough
  (see how `scripts/job-trends.js` counts skills without any AI)
- An **agent skill** that checks a submission's eval record for missing parts

## Rules

- **Don't try to get the answer key.** It's kept private on purpose, so the
  benchmark stays fair. If you find a bug, report it. Don't ask an agent to
  guess what the "official" bugs are.
- **Don't paste secrets or private data** into any AI tool.
- **Say so when an agent helped.** See the [Agent Policy](../CONTRIBUTING.md#agent-policy).
- **Scores are about the agent, not about you.** A low score still teaches
  something. Share it.
